export const SERVERS = [
  {
    label: "Server 1",
    movie: (id: string) => `https://vidfast.pro/movie/${id}`,
    tv: (id: string, s: string, e: string) => `https://vidfast.pro/tv/${id}/${s}/${e}`,
  },
  {
    label: "Server 2",
    movie: (id: string) => `https://vidlink.pro/movie/${id}`,
    tv: (id: string, s: string, e: string) => `https://vidlink.pro/tv/${id}/${s}/${e}`,
  },
  {
    label: "Server 3",
    movie: (id: string) => `https://vidsrc.to/embed/movie/${id}`,
    tv: (id: string, s: string, e: string) => `https://vidsrc.to/embed/tv/${id}/${s}/${e}`,
  },
  {
    label: "Server 4",
    movie: (id: string) => `https://111movies.com/movie/${id}`,
    tv: (id: string, s: string, e: string) => `https://111movies.com/tv/${id}/${s}/${e}`,
  },
];

export function buildSrc(
  server: number,
  type: "movie" | "tv",
  id: string,
  season: string,
  episode: string,
) {
  const s = SERVERS[server] ?? SERVERS[0];
  return type === "movie" ? s.movie(id) : s.tv(id, season, episode);
}