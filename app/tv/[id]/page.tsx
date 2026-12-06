import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CastList } from "@/components/cast-list";
import { Row } from "@/components/row";
import { SeasonGrid } from "@/components/season-grid";
import { TitleHero } from "@/components/title-hero";
import { getDetail } from "@/lib/tmdb";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const detail = await getDetail("tv", id);
  if (!detail) return { title: "Not found" };
  return { title: detail.name ?? "Series", description: detail.overview?.slice(0, 160) };
}

export default async function TvPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getDetail("tv", id);
  if (!detail) notFound();

  return (
    <>
      <TitleHero detail={detail} type="tv" watchHref={`/watch/tv/${id}?season=1&episode=1`} />
      <SeasonGrid tvId={detail.id} seasons={detail.seasons ?? []} />
      <CastList cast={detail.credits?.cast ?? []} />
      <div className="space-y-10 py-8">
        <Row title="More like this" items={detail.recommendations?.results ?? []} />
      </div>
    </>
  );
}