"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Trash2, Download } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { img } from "@/lib/tmdb";
import { readDownloads, removeDownload, type DownloadItem } from "@/lib/downloads";

export default function DownloadsPage() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<DownloadItem[]>([]);

  useEffect(() => {
    if (user) setItems(readDownloads(user.id));
  }, [user]);

  if (loading) return null;

  if (!user) {
    return (
      <div className="mx-auto max-w-sm px-4 py-24 text-center">
        <Download className="mx-auto size-8 text-neutral-500" />
        <h1 className="mt-4 text-xl font-bold text-white">Downloads</h1>
        <p className="mt-2 text-sm text-neutral-400">Sign in to save titles for offline viewing.</p>
        <Link href="/login?next=/downloads" className="mt-6 inline-block rounded-full bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-8 sm:px-8">
      <h1 className="mb-6 text-2xl font-bold text-white">Downloads</h1>
      {items.length ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {items.map((item) => {
            const src = img(item.poster_path, "w342");
            return (
              <div key={`${item.type}-${item.id}`}>
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-[#16161c]">
                  {src && <Image src={src} alt={item.title} fill sizes="180px" className="object-cover" />}
                  <Link
                    href={item.type === "tv" ? `/watch/tv/${item.id}?season=1&episode=1` : `/watch/movie/${item.id}`}
                    className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition hover:opacity-100"
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-white">
                      <Play className="size-5 fill-black" />
                    </span>
                  </Link>
                </div>
                <p className="mt-2 line-clamp-1 text-[13px] text-neutral-200">{item.title}</p>
                <div className="mt-1 flex items-center gap-2">
                  <a
                    href={item.type === "tv" ? `https://dl.vidsrc.vip/tv/${item.id}/1/1` : `https://dl.vidsrc.vip/movie/${item.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-violet-400 hover:underline"
                  >
                    Video file
                  </a>
                  <button
                    onClick={() => {
                      removeDownload(user.id, item.id, item.type);
                      setItems(readDownloads(user.id));
                    }}
                    className="flex items-center gap-1 text-[11px] text-neutral-500 hover:text-red-400"
                  >
                    <Trash2 className="size-3" /> Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-neutral-400">Nothing saved. Open a title and press Download.</p>
      )}
    </div>
  );
}