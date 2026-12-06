"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Users } from "lucide-react";
import { supabase, supabaseReady } from "@/lib/supabase";
import type { MediaType } from "@/lib/types";

export function WatchPartyButton({
    id,
    type,
    title,
    posterPath,
    season,
    episode,
}: {
    id: number;
    type: MediaType;
    title: string;
    posterPath: string | null;
    season: string;
    episode: string;
}) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);

    const create = async () => {
        if (!supabaseReady || !supabase) {
            alert("Supabase keys missing in .env.local");
            return;
        }
        setBusy(true);
        const code = Math.random().toString(36).slice(2, 8);
        const hostId = crypto.randomUUID();
        window.localStorage.setItem(`wt:host:${code}`, hostId);

        const { error } = await supabase.from("parties").insert({
            code,
            type,
            tmdb_id: id,
            season: Number(season),
            episode: Number(episode),
            server: 0,
            is_playing: true,
            position: 0,
            host_id: hostId,
            title,
            poster_path: posterPath, 
        });

        if ( error ) {
            alert(error.message);
            setBusy(false);
            return;
        }
        router.push(`/party/${code}`);
    };

    return (
        <button
          onClick={create}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-60"
          >
            <Users className="size-4" />
            {busy ? "Creating..." : "Watch Together"}
          </button>
    );
}