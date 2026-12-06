import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "watch Together",
        short_name: "Watch Together",
        start_url: "/",
        display: "standalone",
        background_color: "#0a0a0d",
        theme_color: "0a0a0d",
    };
}