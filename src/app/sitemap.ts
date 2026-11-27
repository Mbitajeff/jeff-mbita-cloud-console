import type { MetadataRoute } from "next";
import { consoleViews } from "@/lib/consoleNav";
import { experiences } from "@/lib/experiences";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([...experiences.map((e) => e.href), ...Object.values(consoleViews).map((v) => v.href)]);
  return [...paths].map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
