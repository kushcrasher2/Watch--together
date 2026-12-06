"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { img } from "@/lib/tmdb";
import { readList, writeList, type WatchItem } from "@/lib/watchlist";

export default function MyListPage() {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readList());
    setReady(true);
  }, []);

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-bold text-white">My List</h1>
      {!ready ? null : items.length ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {items.map((item) => {
            const src = img(item.poster_path, "w342");
            return (
              <div key={`${item.type}-${item.id}`}>
                <Link href={`/${item.type}/${item.id}`} className="block">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-800">
                    {src && <Image src={src} alt={item.title} fill sizes="180px" className="object-cover" />}
                  </div>
                  <p className="mt-2 line-clamp-1 text-[13px] text-neutral-200">{item.title}</p>
                </Link>
                <button
                  onClick={() => {
                    const next = items.filter((i) => !(i.id === item.id && i.type === item.type));
                    setItems(next);
                    writeList(next);
                  }}
                  className="mt-1 flex items-center gap-1 text-[11px] text-neutral-500 hover:text-red-400"
                >
                  <Trash2 className="size-3" /> Remove
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-neutral-400">Empty. Open a title and press “My List”.</p>
      )}
    </div>
  );
}