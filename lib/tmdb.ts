import type { Episode, MediaType, Paged, Title, TitleDetail } from "./types";

const BASE = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;
const IMG_BASE = "https://image.tmdb.org/t/p";

export function img(path: string | null | undefined, size = "w500") {
  return path ? `${IMG_BASE}/${size}${path}` : null;
}

async function call<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!KEY) {
    console.warn("[tmdb] TMDB_API_KEY missing");
    return null;
  }
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", KEY);
  url.searchParams.set("language", "en-US");
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
      if (!res.ok) {
        console.error(`[tmdb] ${res.status} ${path}`);
        return null;
      }
      return (await res.json()) as T;
    } catch (err) {
      if (attempt === 1) {
        console.error("[tmdb] failed", err);
        return null;
      }
    }
  }
  return null;
}

function clean(items: Title[] | undefined): Title[] {
  return (items ?? []).filter(
    (i) => i.media_type === "movie" || i.media_type === "tv" || (!i.media_type && i.id),
  );
}

export async function getTrending(window: "day" | "week" = "week") {
  const data = await call<Paged<Title>>(`/trending/all/${window}`);
  return clean(data?.results);
}

export async function getPopular(type: MediaType) {
  const data = await call<Paged<Title>>(`/${type}/popular`);
  return clean(data?.results);
}

export async function getTopRated(type: MediaType) {
  const data = await call<Paged<Title>>(`/${type}/top_rated`);
  return clean(data?.results);
}

export async function getByList(type: MediaType, list: string) {
  const map: Record<string, string> = {
    popular: "popular",
    "top-rated": "top_rated",
    upcoming: "upcoming",
    "now-playing": "now_playing",
    "on-the-air": "on_the_air",
    "airing-today": "airing_today",
  };
  const data = await call<Paged<Title>>(`/${type}/${map[list] ?? "popular"}`);
  return clean(data?.results);
}

export async function getByGenre(type: MediaType, genreId: string) {
  const data = await call<Paged<Title>>(`/discover/${type}`, {
    with_genres: genreId,
    sort_by: "popularity.desc",
  });
  return clean(data?.results);
}

export async function getGenres(type: MediaType) {
  const data = await call<{ genres: { id: number; name: string }[] }>(`/genre/${type}/list`);
  return data?.genres ?? [];
}

export async function search(query: string, page = "1") {
  const data = await call<Paged<Title>>("/search/multi", {
    query,
    page,
    include_adult: "false",
  });
  return clean(data?.results).filter((i) => i.media_type !== "person");
}

export async function getDetail(type: MediaType, id: string) {
  return call<TitleDetail>(`/${type}/${id}`, {
    append_to_response: "credits,recommendations,similar",
  });
}

export async function getSeason(tvId: string, seasonNumber: string) {
  return call<{ episodes: Episode[] }>(`/tv/${tvId}/season/${seasonNumber}`);
}