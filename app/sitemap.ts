import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/signup", priority: 0.9 },
    { path: "/login", priority: 0.8 },
    { path: "/download", priority: 0.8 },
    { path: "/forgot-password", priority: 0.6 },
  ];

  return routes.map(({ path, priority }) => ({
    url: new URL(path, origin).toString(),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));
}
