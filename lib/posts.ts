import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { codeToHtml } from "shiki";
import { covers } from "./covers";

const folder = join(process.cwd(), "content/articles");

export interface Post {
  slug: string; title: string; excerpt: string; tags: string[]; date: string; updated?: string;
  /** Name of a picture in lib/covers.ts. */
  cover: string;
  minutes: number; body: string;
}

const day = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));

/** Every post, newest first. */
export const posts: Post[] = readdirSync(folder).filter((f) => f.endsWith(".mdx")).map((file) => {
  const { data, content } = matter(readFileSync(join(folder, file), "utf8"));
  for (const need of ["title", "excerpt", "date", "cover"]) if (!data[need]) throw new Error(`${file} has no ${need}`);
  if (!covers[data.cover]) throw new Error(`${file}: no cover called ${data.cover}`);
  return {
    slug: file.replace(/\.mdx$/, ""), title: data.title, excerpt: data.excerpt, tags: data.tags ?? [], cover: data.cover,
    date: day(data.date), updated: data.updated && day(data.updated),
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)), body: content,
  };
}).sort((a, b) => b.date.localeCompare(a.date) || b.title.localeCompare(a.title));

export const showDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** Turns a post into HTML, with coloured code and a list of its headings. */
export async function render(body: string) {
  const headings: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const html = await new Marked({
    async: true,
    async walkTokens(token) {
      if (token.type !== "code") return;
      // After the language: a file name, "run", "setup" (run before the others) or "demo=name" (a program in demos/go).
      const [lang = "text", ...rest] = (token.lang ?? "").trim().split(/\s+/).filter(Boolean);
      const demo = rest.find((r: string) => r.startsWith("demo="))?.slice(5);
      const file = demo ? "main.go" : rest.find((r: string) => r.includes(".")) ?? (lang === "text" ? "output" : lang);
      const source = demo ? readFileSync(join(process.cwd(), "demos/go", demo, "main.go"), "utf8") : token.text;
      const data = demo ? ` data-run="go" data-demo="${escape(demo)}"` : rest.includes("run") ? ` data-run="${escape(lang)}"` : rest.includes("setup") ? ` data-setup="${escape(lang)}"` : "";
      const hint = rest.includes("run") ? " <i>You can change this</i>" : "";
      const code = await codeToHtml(source.trim(), { lang, theme: "night-owl" });
      Object.assign(token, { type: "html", block: true, text: `<figure class="code"${data}><figcaption>${escape(file)}${hint}</figcaption>${code}</figure>` });
    },
    renderer: {
      heading({ tokens, depth, text }) {
        let id = text.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");
        while (used.has(id)) id += "-2";
        used.add(id);
        const level = Math.max(2, depth);
        if (level === 2) headings.push({ id, text: text.replace(/[`_*]/g, "") });
        return `<h${level} id="${id}"><a href="#${id}">${this.parser.parseInline(tokens)}</a></h${level}>`;
      },
    },
  }).parse(body);
  return { html, headings };
}
