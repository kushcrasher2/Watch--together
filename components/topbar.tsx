"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Users } from "lucide-react";
import { AccountMenu } from "./account-menu";

export function Topbar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="glass sticky top-0 z-30 border-b border-white/[0.06]">
      <div className="flex h-16 items-center gap-2 pl-16 pr-4 sm:gap-3 sm:pr-6 md:pl-6 lg:pr-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 md:hidden">
          <span className="grid size-8 place-items-center rounded-lg bg-violet-600">
            <Users className="size-3.5 text-white" />
          </span>
          <span className="hidden text-sm font-bold text-white sm:inline">
            Watch<span className="text-violet-400">Together</span>
          </span>
        </Link>

        <form onSubmit={submit} className="relative min-w-0 flex-1 md:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search films and series…"
            className="w-full rounded-full border border-white/[0.08] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-violet-500/50"
          />
        </form>

        <Link
          href="/browse/movie/popular"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 lg:flex"
        >
          <Users className="size-4" /> Party
        </Link>

        <div className="shrink-0">
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}