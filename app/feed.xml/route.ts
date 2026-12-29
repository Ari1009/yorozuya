import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";
const clean = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts.map((p) => `<item><title>${clean(p.title)}</title><link>${site.url}/articles/${p.slug}</link><guid>${site.url}/articles/${p.slug}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${clean(p.excerpt)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${site.name}</title><link>${site.url}</link><description>${clean(site.line)}</description><language>en</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
