import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllSlugs } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = ["", "/work", "/about"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projects = getAllSlugs().map((slug) => ({
    url: `${site.url}/work/${slug}`,
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...routes, ...projects];
}
