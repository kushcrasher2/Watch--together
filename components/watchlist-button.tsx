"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { isSaved, toggleSaved } from "@/lib/watchlist";
import type { MediaType } from "@/lib/types";

export function WatchlistButton({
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
    const [saved, setSaved] = useState(false);

    useEffect(() => setSaved(isSaved(id, type)), [id, type]);

    return (
        <button
        onClick={() => setSaved(toggleSaved({ id,type,title, poster_path: posterPath }))}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
        >
            {saved ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
            {saved ? "In My List" : "My List"}
        </button>
    );
}