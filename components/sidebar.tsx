"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  Film,
  Tv,
  Bookmark,
  Download,
  Clapperboard,
  Ghost,
  Rocket,
  Sparkles,
  Heart,
  Sword,
  Menu,
  X,
  Users,
} from "lucide-react";
import { InstallButton } from "./install-button";

const main = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse/movie/popular", label: "Movies", icon: Film },
  { href: "/browse/tv/popular", label: "TV Shows", icon: Tv },
  { href: "/my-list", label: "My List", icon: Bookmark },
  { href: "/downloads", label: "Downloads", icon: Download },
];

const genres = [
  { href: "/genre/movie/28", label: "Action", icon: Sword },
  { href: "/genre/movie/35", label: "Comedy", icon: Sparkles },
  { href: "/genre/movie/27", label: "Horror", icon: Ghost },
  { href: "/genre/movie/10749", label: "Romance", icon: Heart },
  { href: "/genre/movie/16", label: "Animation", icon: Clapperboard },
  { href: "/genre/movie/878", label: "Sci-Fi", icon: Rocket },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const item = (href: string, label: string, Icon: typeof Home) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={
        pathname === href
          ? "flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-medium text-white"
          : "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-400 transition hover:bg-white/5 hover:text-white"
      }
    >
      <Icon className="size-[18px]" />
      {label}
    </Link>
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed left-4 top-4 z-50 rounded-xl border border-white/10 bg-black/60 p-2.5 text-white backdrop-blur md:hidden"
      >
        <Menu className="size-5" />
      </button>

      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/70 md:hidden" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-white/[0.06] bg-[#0d0d11] px-4 py-6 transition-transform duration-300 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-violet-600">
              <Users className="size-4 text-white" />
            </span>
            <span className="text-[15px] font-bold leading-tight text-white">
              Watch
              <br />
              <span className="text-violet-400">Together</span>
            </span>
          </Link>
          <button onClick={() => setOpen(false)} className="text-neutral-500 md:hidden">
            <X className="size-5" />
          </button>
        </div>

        <nav className="space-y-1">{main.map((i) => item(i.href, i.label, i.icon))}</nav>

        <p className="mb-2 mt-7 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
          Browse
        </p>
        <nav className="space-y-1">{genres.map((i) => item(i.href, i.label, i.icon))}</nav>

        <div className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-600/10 p-4">
          <p className="text-sm font-semibold text-white">Watch in sync</p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-400">
            Open any title and press <span className="text-violet-300">Watch Together</span> to
            share a party link.
          </p>
          <InstallButton />
        </div>
      </aside>
    </>
  );
}