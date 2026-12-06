"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Download } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { addDownload, isDownloaded } from "@/lib/downloads";
import type { MediaType } from "@/lib/types";

export function DownloadButton({
  id,
  type,
  title,
  posterPath,
}: {
  id: number;
  type: MediaType;
  title: string;
  posterPath: string | null;
}) {
  const { user, loading } = useAuth();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) setSaved(isDownloaded(user.id, id, type));
  }, [user, id, type]);

  if (loading) return null;

  if (!user) {
    return (
      <Link
        href="/login?next=/downloads"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-neutral-200 hover:bg-white/10"
      >
        <Download className="size-4" /> Sign in to download
      </Link>
    );
  }

  if (saved) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-300">
        <Check className="size-4" /> Saved offline
      </span>
    );
  }

  return (
    <button
      onClick={() => {
        addDownload(user.id, { id, type, title, poster_path: posterPath, savedAt: Date.now() });
        if (posterPath) {
          window.location.href = `/api/poster?path=${encodeURIComponent(posterPath)}&name=${encodeURIComponent(title)}`;
        }
        setSaved(true);
      }}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-neutral-200 hover:bg-white/10"
    >
      <Download className="size-4" /> Download
    </button>
  );
}