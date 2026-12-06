"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const Ctx = createContext<{ user: User | null; loading: boolean }>({
  user: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const client = supabase;
    if (!client) {
      setLoading(false);
      return;
    }

    let settled = false;
    const settle = (next: User | null) => {
      if (settled) return;
      settled = true;
      setUser(next);
      setLoading(false);
    };

    const timer = setTimeout(() => settle(null), 3000);

    client.auth
      .getSession()
      .then(({ data }) => settle(data.session?.user ?? null))
      .catch(() => settle(null));

    const { data: sub } = client.auth.onAuthStateChange((_e, session: Session | null) => {
      settled = true;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      clearTimeout(timer);
      sub.subscription.unsubscribe();
    };
  }, []);

  return <Ctx.Provider value={{ user, loading }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);