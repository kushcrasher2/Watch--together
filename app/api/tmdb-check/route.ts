import { NextResponse } from "next/server";

export async function GET() {
  const key = process.env.TMDB_API_KEY;
  if (!key) return NextResponse.json({ ok: false, reason: "TMDB_API_KEY is not loaded" });

  const res = await fetch(`https://api.themoviedb.org/3/trending/all/week?api_key=${key}`);
  const body = await res.json().catch(() => null);

  return NextResponse.json({
    ok: res.ok,
    status: res.status,
    keyLength: key.length,
    keyHasSpaces: key !== key.trim(),
    resultCount: Array.isArray(body?.results) ? body.results.length : 0,
    upstreamMessage: body?.status_message ?? null,
  });
}