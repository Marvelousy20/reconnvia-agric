import type { MetadataRoute } from "next";
import { site } from "@/lib/config/site";

const routes = [
  "",
  "/how-it-works",
  "/for-buyers",
  "/for-suppliers",
  "/trust",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/sign-in",
  "/register",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route || "/"}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
