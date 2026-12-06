import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { img } from "@/lib/tmdb";
import type { Title } from "@/lib/types";

export function PosterCard({ item }: { item: Title }) {
  const type =
    item.media_type === "tv"
      ? "tv"
      : item.media_type === "movie"
        ? "movie"
        : item.name
          ? "tv"
          : "movie";
  const label = item.title ?? item.name ?? "Untitled";
  const src = img(item.poster_path, "w342");
  const year = (item.release_date ?? item.first_air_date ?? "").slice(0, 4);

  return (
    <Link href={`/${type}/${item.id}`} className="group block w-full">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#16161c] ring-1 ring-white/[0.06] transition duration-300 group-hover:ring-violet-500/50">
        {src ? (
          <Image
            src={src}
            alt={label}
            fill
            sizes="(max-width: 640px) 33vw, 180px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center px-2 text-center text-xs text-neutral-600">
            No poster
          </div>
        )}
        {item.vote_average ? (
          <span className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-black/80 px-1.5 py-0.5 text-[11px] font-bold text-amber-400">
            <Star className="size-3 fill-amber-400" />
            {item.vote_average.toFixed(1)}
          </span>
        ) : null}
      </div>
      <p className="mt-2 line-clamp-1 text-[13px] font-medium text-neutral-200 group-hover:text-white">
        {label}
      </p>
      <p className="text-[11px] text-neutral-500">
        {year || "—"} · {type === "tv" ? "Series" : "Film"}
      </p>
    </Link>
  );
}