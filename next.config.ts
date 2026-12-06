import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.137.1", "10.10.23.241"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" }],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;