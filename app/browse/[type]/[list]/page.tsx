import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaGrid } from "@/components/media-grid";
import { getByList } from "@/lib/tmdb";
import type { MediaType } from "@/lib/types";

const LABELS: Record<string, string> = {
  popular: "Popular",
  "top-rated": "Top rated",
  upcoming: "Upcoming",
  "now-playing": "In cinemas",
  "on-the-air": "On the air",
  "airing-today": "Airing today",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; list: string }>;
}): Promise<Metadata> {
  const { type, list } = await params;
  return { title: `${LABELS[list] ?? "Browse"} ${type === "tv" ? "series" : "films"}` };
}

export default async function BrowsePage({
  params,
}: {
  params: Promise<{ type: string; list: string }>;
}) {
  const { type, list } = await params;
  if (type !== "movie" && type !== "tv") notFound();
  const mediaType = type as MediaType;
  const items = await getByList(mediaType, list);

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-bold text-white">
        {LABELS[list] ?? "Browse"} {mediaType === "tv" ? "series" : "films"}
      </h1>
      {items.length ? (
        <MediaGrid items={items.map((i) => ({ ...i, media_type: mediaType }))} />
      ) : (
        <p className="text-sm text-neutral-400">Nothing here yet.</p>
      )}
    </div>
  );
}