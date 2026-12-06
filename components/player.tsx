"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { buildSrc, SERVERS } from "@/lib/servers";
import type { MediaType } from "@/lib/types";

export function Player({
  type,
  id,
  season,
  episode,
  server: external,
  onServerChange,
}: {
  type: MediaType;
  id: string;
  season: string;
  episode: string;
  server?: number;
  onServerChange?: (n: number) => void;
}) {
  const [local, setLocal] = useState(0);
  const server = external ?? local;
  const setServer = (n: number) => {
    setLocal(n);
    onServerChange?.(n);
  };
  const src = buildSrc(server, type, id, season, episode);

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <iframe
          key={src}
          src={src}
          title="Player"
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="origin"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] uppercase tracking-widest text-neutral-500">Source</span>
        {SERVERS.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setServer(i)}
            className={
              i === server
                ? "rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                : "rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10"
            }
          >
            {s.label}
          </button>
        ))}
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="ml-auto flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10"
        >
          <ExternalLink className="size-3.5" /> Open in tab
        </a>
      </div>

      <p className="text-[11px] leading-relaxed text-neutral-600">
        Ads come from the host servers, not this site. If one is noisy, switch source — or open it in
        a tab, where a mobile ad-blocker browser can strip them.
      </p>
    </div>
  );
}