export type MediaType = "movie" | "tv";

export interface Title {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  overview?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
}

export interface Season {
  id: number;
  season_number: number;
  name: string;
  episode_count: number;
  poster_path: string | null;
  air_date: string | null;
}

export interface Episode {
  id: number;
  episode_number: number;
  name: string;
  overview: string;
  still_path: string | null;
  air_date: string | null;
  runtime: number | null;
}

export interface TitleDetail extends Title {
  runtime?: number | null;
  episode_run_time?: number[];
  tagline?: string;
  status?: string;
  genres: { id: number; name: string }[];
  number_of_seasons?: number;
  seasons?: Season[];
  credits?: {
    cast: { id: number; name: string; character: string; profile_path: string | null }[];
  };
  recommendations?: { results: Title[] };
  similar?: { results: Title[] };
}

export interface Paged<T> {
  results: T[];
}