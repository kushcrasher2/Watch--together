export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path");
  const name = searchParams.get("name") ?? "poster";

  if (!path) return new Response("Missing path", { status: 400 });

  const upstream = await fetch(`https://image.tmdb.org/t/p/w500${path}`);
  if (!upstream.ok) return new Response("Upstream error", { status: 502 });

  const safe = name.replace(/[^a-z0-9.-]/gi, "_").slice(0, 60);

  return new Response(await upstream.arrayBuffer(), {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Disposition": `attachment; filename="${safe}.jpg"`,
    },
  });
}