"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export function AccountMenu() {
    const { user, loading } = useAuth();
    const router = useRouter();

   if (loading) {
    return <div className="size-9 animate-pulse rounded-full border border-white/15 bg-white/[0.06]" />;
  }

    if (!user) {
        return (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-sm text-neutral-200 hover:bg-white/10"
             >
                <User className="size-4" />
                <span className="hidden sm:inline">Sign in</span>
             </Link> 
        );
    }

    return (
        <div className="flex items-center gap-2">
            <span className="hidden max-w-[130px] truncate text-xs text-neutral-400 sm:block">
                {user.email}
            </span>
            <button
            onClick={async () => {
                await supabase?.auth.signOut();
                router.push("/");
                    router.refresh();
            }}
            aria-label="Sign out"
            className="rounded-full border border-white/15 p-2 text-neutral-300 hover:bg-white/10"
            >
                <LogOut className="size-4" />
            </button>
        </div>
    );
}
