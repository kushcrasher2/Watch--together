import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CastList } from "@/components/cast-list";
import { Row } from "@/components/row";
import { TitleHero } from "@/components/title-hero";
import { getDetail } from "@/lib/tmdb";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const detail = await getDetail("movie", id);
  if (!detail) return { title: "Not found" };
  return { title: detail.title ?? "Film", description: detail.overview?.slice(0, 160) };
}

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getDetail("movie", id);
  if (!detail) notFound();

  return (
    <>
      <TitleHero detail={detail} type="movie" watchHref={`/watch/movie/${id}`} />
      <CastList cast={detail.credits?.cast ?? []} />
      <div className="space-y-10 py-8">
        <Row title="More like this" items={detail.recommendations?.results ?? []} />
        <Row title="Similar" items={detail.similar?.results ?? []} />
      </div>
    </>
  );
}