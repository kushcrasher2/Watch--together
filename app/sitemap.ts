import type { MetadataRoute } from "next";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/browse/movie/popular", "/browse/tv/popular", "/downloads", "/search"].map((r) => ({
    url: `${site}${r}`,
    lastModified: new Date(),
    priority: r === "" ? 1 : 0.7,
  }));
}