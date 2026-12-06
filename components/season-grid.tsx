import Image from "next/image";
import Link from "next/link";
import { img } from "@/lib/tmdb";
import type { Season } from "@/lib/types";

export function SeasonGrid({ tvId, seasons }: {tvId: number; seasons: Season[]}) {
    const usable = seasons.filter((s) => s.season_number > 0);
    if (!usable.length) return null;

    return (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
            <h2 className="mb-4 text-Ig font-semibold text-white">Seasons</h2>
            <div className="flex flex-wrap gap-4">
                {usable.map((s) => (
                    <Link key={s.id} href={`/watch/tv/${tvId}?season=${s.season_number}&episode=1`} className="w-36">
                        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-800">
                        {s.poster_path && (
                            <Image src={img(s.poster_path, "w342")!} alt={s.name} fill sizes="144px" className="object-cover" />
                        )}
                        </div>
                        <p className="mt-2 text-sm text-neutral-200">{s.name}</p>
                        <p className="text-xs text-neutral-500">{s.episode_count} episodes</p>
                    </Link>
                ))}
            </div>
        </section>
    );
}