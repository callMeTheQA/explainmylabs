import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const paths: { path: string; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"]; priority: number }[] =
    [
      { path: "/", changeFrequency: "weekly", priority: 1 },
      { path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
      { path: "/enter", changeFrequency: "monthly", priority: 0.7 },
      { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
      { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
      { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    ];

  return paths.map((item) => ({
    url: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));
}
