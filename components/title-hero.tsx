import Image from "next/image";
import Link from "next/link";
import { Play, Star, Clock } from "lucide-react";
import { img } from "@/lib/tmdb";
import { WatchlistButton } from "./watchlist-button";
import { DownloadButton } from "./download-button";
import type { MediaType, TitleDetail } from "@/lib/types";

export function TitleHero({
  detail,
  type,
  watchHref,
}: {
  detail: TitleDetail;
  type: MediaType;
  watchHref: string;
}) {
  const label = detail.title ?? detail.name ?? "Untitled";
  const backdrop = img(detail.backdrop_path, "w1280");
  const year = (detail.release_date ?? detail.first_air_date ?? "").slice(0, 4);
  const runtime = detail.runtime ?? detail.episode_run_time?.[0] ?? null;

  return (
    <section className="relative">
      <div className="relative h-[46vh] min-h-[300px] w-full">
        {backdrop && (
          <Image src={backdrop} alt={label} fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto -mt-32 max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row">
          {detail.poster_path && (
            <div className="relative hidden h-64 w-44 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10 sm:block">
              <Image src={img(detail.poster_path, "w342")!} alt={label} fill sizes="176px" className="object-cover" />
            </div>
          )}

          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold text-white sm:text-4xl">{label}</h1>
            {detail.tagline && <p className="mt-1 text-sm italic text-neutral-400">{detail.tagline}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-300">
              {detail.vote_average ? (
                <span className="flex items-center gap-1 text-amber-400">
                  <Star className="size-4 fill-amber-400" /> {detail.vote_average.toFixed(1)}
                </span>
              ) : null}
              {year && <span>{year}</span>}
              {runtime ? (
                <span className="flex items-center gap-1">
                  <Clock className="size-4" /> {runtime} min
                </span>
              ) : null}
              {type === "tv" && detail.number_of_seasons ? (
                <span>{detail.number_of_seasons} season{detail.number_of_seasons > 1 ? "s" : ""}</span>
              ) : null}
              <span className="rounded border border-white/20 px-1.5 py-0.5 text-xs uppercase">
                {detail.status ?? type}
              </span>
            </div>

            {detail.genres?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.genres.map((g) => (
                  <Link
                    key={g.id}
                    href={`/genre/${type}/${g.id}`}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300 hover:bg-white/10"
                  >
                    {g.name}
                  </Link>
                ))}
              </div>
            ) : null}

            <p className="mt-4 text-sm leading-relaxed text-neutral-300">{detail.overview}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={watchHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black hover:bg-neutral-200"
              >
                <Play className="size-4 fill-black" /> Play
              </Link>
              <WatchlistButton id={detail.id} type={type} title={label} posterPath={detail.poster_path} />
              <DownloadButton id={detail.id} type={type} title={label} posterPath={detail.poster_path} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}