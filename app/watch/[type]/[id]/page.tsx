import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EpisodeList } from "@/components/episode-list";
import { Player } from "@/components/player";
import { WatchPartyButton } from "@/components/watch-party-button";
import { DownloadButton } from "@/components/download-button";
import { getDetail, getSeason } from "@/lib/tmdb";
import type { MediaType } from "@/lib/types";

export const metadata: Metadata = { title: "Watch" };

export default async function WatchPage({
  params,
  searchParams,
}: {
  params: Promise<{ type: string; id: string }>;
  searchParams: Promise<{ season?: string; episode?: string }>;
}) {
  const { type, id } = await params;
  if (type !== "movie" && type !== "tv") notFound();
  const mediaType = type as MediaType;

  const sp = await searchParams;
  const season = sp.season ?? "1";
  const episode = sp.episode ?? "1";

  const detail = await getDetail(mediaType, id);
  if (!detail) notFound();

  const label = detail.title ?? detail.name ?? "Untitled";
  const seasonData = mediaType === "tv" ? await getSeason(id, season) : null;

  return (
    <div className="px-4 py-6 sm:px-8">
      <Link href={`/${mediaType}/${id}`} className="mb-4 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white">
        <ArrowLeft className="size-4" /> Back
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-bold text-white">{label}</h1>
        {mediaType === "tv" && <span className="text-sm text-neutral-400">S{season} · E{episode}</span>}
        <div className="ml-auto flex gap-2">
          <DownloadButton id={detail.id} type={mediaType} title={label} posterPath={detail.poster_path} />
          <WatchPartyButton
            id={detail.id}
            type={mediaType}
            title={label}
            posterPath={detail.poster_path}
            season={season}
            episode={episode}
          />
        </div>
      </div>

      <Player type={mediaType} id={id} season={season} episode={episode} />
      <p className="mt-3 text-xs text-neutral-500">Third-party sources — switch server if one stalls.</p>

      {mediaType === "tv" && seasonData?.episodes?.length ? (
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-white">Episodes</h2>
          <EpisodeList
            tvId={id}
            seasons={(detail.seasons ?? []).filter((s) => s.season_number > 0)}
            season={season}
            episodes={seasonData.episodes}
            currentEpisode={episode}
          />
        </div>
      ) : null}
    </div>
  );
}