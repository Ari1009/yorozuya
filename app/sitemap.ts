import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...posts.map((p) => ({ url: `${site.url}/articles/${p.slug}`, lastModified: p.updated ?? p.date }))];
}
