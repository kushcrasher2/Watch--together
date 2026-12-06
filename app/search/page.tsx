import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MediaGrid } from "@/components/media-grid";
import { getTrending, search } from "@/lib/tmdb";

export const metadata: Metadata = { title: "Search" };

async function Results({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q, page } = await searchParams;
  const query = (q ?? "").trim();
  const current = Math.max(1, Number(page ?? "1") || 1);

  if (!query) {
    const trending = await getTrending("week");
    return (
      <>
        <p className="mb-4 text-sm text-neutral-400">Trending right now</p>
        <MediaGrid items={trending} />
      </>
    );
  }

  const items = await search(query, String(current));

  if (!items.length && current === 1) {
    return (
      <div className="py-10 text-center">
        <p className="text-sm text-neutral-400">No results for “{query}”.</p>
        <p className="mt-2 text-xs text-neutral-600">Check spelling or try the original title.</p>
      </div>
    );
  }

  return (
    <>
      <MediaGrid items={items} />
      <div className="mt-8 flex items-center gap-3">
        {current > 1 && (
          <Link
            href={`/search?q=${encodeURIComponent(query)}&page=${current - 1}`}
            className="rounded-full border border-white/15 px-5 py-2 text-sm text-neutral-300 hover:bg-white/10"
          >
            Previous
          </Link>
        )}
        {items.length === 20 && (
          <Link
            href={`/search?q=${encodeURIComponent(query)}&page=${current + 1}`}
            className="rounded-full bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-500"
          >
            Load more
          </Link>
        )}
      </div>
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-bold text-white">Search</h1>
      <Suspense fallback={<p className="text-sm text-neutral-400">Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}