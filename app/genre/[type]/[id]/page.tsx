import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaGrid } from "@/components/media-grid";
import { getByGenre, getGenres } from "@/lib/tmdb";
import type { MediaType } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}): Promise<Metadata> {
  const { type, id } = await params;
  const genres = await getGenres(type === "tv" ? "tv" : "movie");
  return { title: genres.find((g) => String(g.id) === id)?.name ?? "Genre" };
}

export default async function GenrePage({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  if (type !== "movie" && type !== "tv") notFound();
  const mediaType = type as MediaType;

  const [genres, items] = await Promise.all([getGenres(mediaType), getByGenre(mediaType, id)]);
  const name = genres.find((g) => String(g.id) === id)?.name ?? "Genre";

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-bold text-white">{name}</h1>
      {items.length ? (
        <MediaGrid items={items.map((i) => ({ ...i, media_type: mediaType }))} />
      ) : (
        <p className="text-sm text-neutral-400">No titles in this genre.</p>
      )}
    </div>
  );
}