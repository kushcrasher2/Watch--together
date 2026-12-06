"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, Pause, Play, Send, SkipForward, Users } from "lucide-react";
import { Player } from "./player";
import { supabase } from "@/lib/supabase";
import type { MediaType } from "@/lib/types";

interface Party {
  code: string;
  type: MediaType;
  tmdb_id: number;
  season: number;
  episode: number;
  server: number;
  is_playing: boolean;
  position: number;
  host_id: string;
  title: string;
}

interface Message {
  id: number;
  author: string;
  body: string;
}

const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

export function PartyRoom({ code }: { code: string }) {
  const [party, setParty] = useState<Party | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState("");
  const [draft, setDraft] = useState("");
  const [clock, setClock] = useState(0);
  const [syncKey, setSyncKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("Connecting…");
  const chatRef = useRef<HTMLDivElement>(null);
  const isHost = useRef(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("wt:name");
    const generated = `Guest-${Math.floor(1000 + Math.random() * 9000)}`;
    setName(stored ?? generated);
    if (!stored) window.localStorage.setItem("wt:name", generated);
  }, []);

 useEffect(() => {
    const client = supabase;
    if (!client) {
      setStatus("Supabase keys missing.");
      return;
    }

    (async () => {
      const { data } = await client.from("parties").select("*").eq("code", code).maybeSingle();
      if (!data) {
        setStatus("This party does not exist or has ended.");
        return;
      }
      setParty(data as Party);
      isHost.current = window.localStorage.getItem(`wt:host:${code}`) === data.host_id;
      setStatus("");

      const { data: msgs } = await client
        .from("party_messages")
        .select("id, author, body")
        .eq("code", code)
        .order("created_at", { ascending: true })
        .limit(200);
      setMessages((msgs ?? []) as Message[]);
    })();

    const channel = client
      .channel(`party-${code}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "parties", filter: `code=eq.${code}` },
        (payload) => setParty(payload.new as Party),
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "party_messages", filter: `code=eq.${code}` },
        (payload) => setMessages((m) => [...m, payload.new as Message]),
      )
      .subscribe();

    return () => {
      client.removeChannel(channel);
    };
  }, [code]);

  useEffect(() => {
    if (!party) return;
    const tick = () => {
      const drift = party.is_playing ? (Date.now() - new Date().getTime()) / 1000 : 0;
      setClock(party.position + Math.max(0, drift % 86400));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [party]);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight });
  }, [messages]);

  const push = async (patch: Partial<Party>) => {
    if (!supabase || !party) return;
    setParty({ ...party, ...patch });
    await supabase.from("parties").update(patch).eq("code", code);
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !draft.trim()) return;
    const body = draft.trim().slice(0, 400);
    setDraft("");
    await supabase.from("party_messages").insert({ code, author: name || "Guest", body });
  };

  if (status) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-sm text-neutral-400">{status}</p>
        <Link href="/" className="mt-4 inline-block text-sm text-violet-400">Back home</Link>
      </div>
    );
  }

  if (!party) return null;

  return (
    <div className="grid gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Link href={`/${party.type}/${party.tmdb_id}`} className="text-neutral-400 hover:text-white">
            <ArrowLeft className="size-4" />
          </Link>
          <h1 className="text-lg font-bold text-white">{party.title}</h1>
          {party.type === "tv" && (
            <span className="text-sm text-neutral-400">S{party.season} · E{party.episode}</span>
          )}
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            <Users className="size-3.5" /> {code}
          </span>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
            className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300 hover:bg-white/10"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Invite"}
          </button>
        </div>

        <Player
          type={party.type}
          id={String(party.tmdb_id)}
          season={String(party.season)}
          episode={String(party.episode)}
          server={party.server}
          onServerChange={(n) => push({ server: n, position: Math.round(clock), is_playing: false })}
        />

        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
          <span className="rounded-md bg-black/60 px-2.5 py-1 font-mono text-sm text-violet-300">
            {fmt(clock)}
          </span>
          {isHost.current ? (
            <>
              <button
                onClick={() => push({ is_playing: !party.is_playing, position: Math.round(clock) })}
                className="rounded-full bg-white p-2 text-black"
                aria-label="Play or pause"
              >
                {party.is_playing ? <Pause className="size-4" /> : <Play className="size-4 fill-black" />}
              </button>
              <button
                onClick={() => {
                  push({ position: Math.max(0, Math.round(clock) - 10) });
                  setSyncKey((k) => k + 1);
                }}
                className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-neutral-300"
              >
                −10s
              </button>
              <button
                onClick={() => {
                  push({ position: Math.round(clock) + 10 });
                  setSyncKey((k) => k + 1);
                }}
                className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-neutral-300"
              >
                +10s
              </button>
              {party.type === "tv" && (
                <button
                  onClick={() => push({ episode: party.episode + 1, position: 0, is_playing: true })}
                  className="flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-neutral-300"
                >
                  <SkipForward className="size-3.5" /> Next
                </button>
              )}
              <span className="ml-auto text-[11px] uppercase tracking-wider text-violet-400">Host</span>
            </>
          ) : (
            <button
              onClick={() => setSyncKey((k) => k + 1)}
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black"
            >
              Sync to {fmt(clock)}
            </button>
          )}
        </div>
        <p className="mt-2 text-[11px] text-neutral-600">Sync remount #{syncKey}</p>
      </div>

      <aside className="flex h-[70vh] flex-col rounded-xl border border-white/[0.08] bg-[#0f0f14] lg:h-auto">
        <p className="border-b border-white/[0.06] px-4 py-3 text-sm font-semibold text-white">Party chat</p>
        <div ref={chatRef} className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
          {messages.length === 0 && <p className="text-xs text-neutral-600">No messages yet.</p>}
          {messages.map((m) => (
            <div key={m.id} className={m.author === name ? "text-right" : ""}>
              <p className="text-[11px] text-neutral-500">{m.author}</p>
              <p
                className={
                  m.author === name
                    ? "inline-block rounded-lg rounded-tr-sm bg-violet-600 px-3 py-1.5 text-sm text-white"
                    : "inline-block rounded-lg rounded-tl-sm bg-white/10 px-3 py-1.5 text-sm text-neutral-200"
                }
              >
                {m.body}
              </p>
            </div>
          ))}
        </div>
        <form onSubmit={send} className="flex gap-2 border-t border-white/[0.06] p-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message…"
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-violet-500/50"
          />
          <button className="rounded-lg bg-violet-600 p-2 text-white" aria-label="Send">
            <Send className="size-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}