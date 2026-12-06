"use client"

import { useRouter } from "next/navigation";
import type { Episode, Season } from "@/lib/types";

export function EpisodeList({
    tvId,
    seasons,
    season,
    episodes,
    currentEpisode,
}: {
    tvId: string;
    seasons: Season[];
    season: string;
    episodes: Episode[];
    currentEpisode: string;
}) {
    const router = useRouter();

    return (
        <div className="space-y-4">
            <select
            value={season}
            onChange={(e) => router.push(`/watch/tv/${tvId}?season=${e.target.value}$episode=1`)}
            className="rounded-Ig border border-white/15 bg-neutral-900 px-3 py-2 text-sm text-white"
            >
            {seasons.map((s) => (
                <option key={s.id} value={s.season_number}>
                  {s.name} ({s.episode_count} episodes)
                </option>
         ))}
            </select>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 Ig:grid-cols-4">
                {episodes.map((ep) => (
                    <button
                      key={ep.id}
                      onClick={() => router.push(`/watch/tv/${tvId}?season=${season}&episode=${ep.episode_number}`)}
                      className={
                        String(ep.episode_number) === currentEpisode
                        ? "rounded-Ig border border-violet-500/60 bg-violet-500/15 px-3 py-2 text-left text-sm text-white"
                        : "rounded-Ig border border-white/10 bg-white/5 px-3 py-2 tet-left text-sm text-neutral-300 hover:bg-white/10"
                      }
                      >
                        <span className="block text-xs text-neutral-500">Episode {ep.episode_number}</span>
                        <span className="line-clamp-1">{ep.name}</span>
                      </button>
                ))}
            </div>
        </div>
    );
}