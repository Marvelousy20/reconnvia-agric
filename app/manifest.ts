import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Reconnvia",
    short_name: "Reconnvia",
    description:
      "B2B agricultural procurement for commercial buyers, farmers, cooperatives and aggregators.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F6F0",
    theme_color: "#204C38",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
