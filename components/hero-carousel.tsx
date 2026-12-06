"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Play, Info, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { img } from "@/lib/tmdb";
import type { Title } from "@/lib/types";

export function HeroCarousel({ items }: { items: Title[] }) {
  const slides = items.slice(0, 6);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, [slides.length]);

  if (!slides.length) return null;

  const item = slides[index];
  const type = item.media_type === "tv" || (!item.title && item.name) ? "tv" : "movie";
  const label = item.title ?? item.name ?? "Untitled";
  const backdrop = img(item.backdrop_path, "w1280");
  const year = (item.release_date ?? item.first_air_date ?? "").slice(0, 4);
  const move = (d: number) => setIndex((i) => (i + d + slides.length) % slides.length);

  return (
    <section className="relative h-[68vh] min-h-[440px] w-full overflow-hidden">
      {backdrop && (
        <Image
          key={backdrop}
          src={backdrop}
          alt={label}
          fill
          priority
          sizes="100vw"
          className="animate-slide object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/60 to-[#0a0a0d]/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0d]/85 via-transparent to-transparent" />

      <div className="absolute inset-x-0 bottom-16 px-4 sm:px-8">
        <div key={item.id} className="animate-fade max-w-2xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-violet-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Featured
            </span>
            {item.vote_average ? (
              <span className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                <Star className="size-3.5 fill-amber-400" /> {item.vote_average.toFixed(1)}
              </span>
            ) : null}
            {year && <span className="text-xs text-neutral-400">{year}</span>}
          </div>

          <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl">
            {label}
          </h1>
          <p className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {item.overview}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={type === "tv" ? `/watch/tv/${item.id}?season=1&episode=1` : `/watch/movie/${item.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black hover:bg-neutral-200"
            >
              <Play className="size-4 fill-black" /> Play now
            </Link>
            <Link
              href={`/${type}/${item.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              <Info className="size-4" /> More info
            </Link>
          </div>
        </div>
      </div>

      <button
        onClick={() => move(-1)}
        aria-label="Previous"
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/40 p-3 text-white hover:bg-black/70 sm:block"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        onClick={() => move(1)}
        aria-label="Next"
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/40 p-3 text-white hover:bg-black/70 sm:block"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            className={
              i === index ? "h-1.5 w-7 rounded-full bg-white" : "size-1.5 rounded-full bg-white/35"
            }
          />
        ))}
      </div>
    </section>
  );
}