import Link from "next/link";

export function Footer() {
    return (
        <footer className="mt-20 border-t border-white/[0.06] px-4 py-10 text-sm text-neutral-500 sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-rowsm:justify-between">
                <div className="max-w-sm space-y-2">
                    <p className="font-semibold text-neutral-300">Watch Together</p>
                    <p>
                        Metadata and artwork from {" "}
                        <Link href="https://www.themoviedb.org" className="underline hover:text-white">
                        TMDB
                        </Link>
                        This product use the TMDB API but is not endorsed or certified by TMDB.
                    </p>
                </div>
                <nav className="f;ex flex-wrap gap-4">
                    <Link href="/browse/movie/popular" className="hover:text-white">Movies</Link>
                    <Link href="/browse/tv/popular" className="hover:text-white">TV Shows</Link>
                    <Link href="/downloads" className="hover:text-white">Downloads</Link>
                </nav>
            </div>
            <p className="mx-auto mt-8 max-w-6xl text-xs text-neutral-600">
              © {new Date().getFullYear()} Watch Together. Playback is served by third-party providers.
            </p>
        </footer>
    );
}