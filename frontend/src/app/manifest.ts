import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trace",
    short_name: "Trace",
    description: "Track campus transport live and leave exactly when you need to.",
    start_url: "/",
    display: "standalone",
    theme_color: "#4F46E5",
    background_color: "#f7f7fb",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}