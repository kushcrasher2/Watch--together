import Image from "next/image";
import { img } from "@/lib/tmdb"

export function CastList({
    cast,
}: {
    cast: { id: number; name: string; character: string; profile_path: string | null }[];
}) {
    if (!cast.length) return null;

    return (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
            <h2 className="mb-4 text_Ig font-semibold text-white">Cast</h2>
            <div className="no-scrollbar flex gap-4 overflow-x-auto">
                {cast.slice(0, 12).map((p) => {
                    const src = img(p.profile_path, "w185");
                    return (
                        <div key={p.id} className="w-24 shrink-0 text-center">
                            <div className="relative mx-auto size-20 overflow-hidden rounded-full bg-neutral-800">
                                {src && <Image src={src} alt={p.name} fill sizes="80px" className="object-cover" />}
                            </div>
                            <p className="mt-2 line-clamp-2 text-xs font-medium text-neutral-200">{p.name}</p>
                            <p className="line-clamp-1 text-[11px] text-neutral-500">{p.character}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}