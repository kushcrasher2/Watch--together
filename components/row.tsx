"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PosterCard } from "./poster-card";
import type { Title } from "@/lib/types";

export function Row({
  title,
  items,
  href,
}: {
  title: string;
  items: Title[];
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  if (!items.length) return null;

  return (
    <section className="animate-fade">
      <div className="mb-3 flex items-center justify-between px-4 sm:px-8">
        <h2 className="text-base font-bold tracking-tight text-white sm:text-lg">{title}</h2>
        <div className="flex items-center gap-2">
          {href && (
            <Link href={href} className="text-xs font-medium text-neutral-400 hover:text-violet-400">
              See all
            </Link>
          )}
          <button
            onClick={() => ref.current?.scrollBy({ left: -620, behavior: "smooth" })}
            aria-label="Left"
            className="hidden rounded-full border border-white/10 p-1.5 text-neutral-300 hover:bg-white/10 sm:block"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            onClick={() => ref.current?.scrollBy({ left: 620, behavior: "smooth" })}
            aria-label="Right"
            className="hidden rounded-full border border-white/10 p-1.5 text-neutral-300 hover:bg-white/10 sm:block"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-2 sm:px-8">
        {items.map((item) => (
          <div key={`${item.media_type ?? "x"}-${item.id}`} className="w-[132px] shrink-0 sm:w-[158px]">
            <PosterCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}