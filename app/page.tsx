import { HeroCarousel } from "@/components/hero-carousel";
import { Row } from "@/components/row";
import { getByGenre, getByList, getPopular, getTopRated, getTrending } from "@/lib/tmdb";

export default async function HomePage() {
  const [trending, nowPlaying, popularMovies, topMovies, popularTv, topTv, animation] =
    await Promise.all([
      getTrending("week"),
      getByList("movie", "now-playing"),
      getPopular("movie"),
      getTopRated("movie"),
      getPopular("tv"),
      getTopRated("tv"),
      getByGenre("movie", "16"),
    ]);

  if (!trending.length && !popularMovies.length) {
    return (
      <div className="px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-white">No data from TMDB</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-neutral-400">
          Open{" "}
          <a href="/api/tmdb-check" className="text-violet-400 underline">/api/tmdb-check</a>{" "}
          to see the reason, fix the key, then fully restart the server.
        </p>
      </div>
    );
  }

  return (
    <div className="pb-10">
      <HeroCarousel items={trending.length ? trending : popularMovies} />
      <div className="relative z-10 -mt-8 space-y-9">
        <Row title="Trending this week" items={trending} />
        <Row title="In cinemas" items={nowPlaying} href="/browse/movie/now-playing" />
        <Row title="Popular films" items={popularMovies} href="/browse/movie/popular" />
        <Row title="Top rated films" items={topMovies} href="/browse/movie/top-rated" />
        <Row title="Popular series" items={popularTv} href="/browse/tv/popular" />
        <Row title="Top rated series" items={topTv} href="/browse/tv/top-rated" />
        <Row title="Animation" items={animation} href="/genre/movie/16" />
      </div>
    </div>
  );
}