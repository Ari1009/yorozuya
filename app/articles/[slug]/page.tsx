import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Comments } from "@/components/Comments";
import { CodeTools } from "@/components/CodeTools";
import { Credit } from "@/components/Credit";
import { Print } from "@/components/Print";
import { covers } from "@/lib/covers";
import { posts, render, showDate } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/articles/${slug}` }, openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date, modifiedTime: p.updated, authors: [site.portfolio] } };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const i = posts.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = posts[i], newer = posts[i - 1], older = posts[i + 1];
  const { html, headings } = await render(p.body);
  return (
    <article className={`post ${covers[p.cover].ink}`}>
      <div className="progress" aria-hidden="true" />
      <header>
        <div>
          <p className="no">No. {posts.length - i}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.excerpt}</p>
          <p className="meta"><time dateTime={p.date}>{showDate(p.date)}</time>{p.updated && <> · Updated <time dateTime={p.updated}>{showDate(p.updated)}</time></>} · {p.minutes} min read</p>
          <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div><Print name={p.cover} eager /><Credit name={p.cover} /></div>
      </header>
      {headings.length > 2 && <nav className="contents" aria-label="In this post"><b>In this post</b><ol>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol></nav>}
      <div className="words" dangerouslySetInnerHTML={{ __html: html }} />
      <CodeTools />
      <nav className="more" aria-label="More posts">
        {older && <Link href={`/articles/${older.slug}`}><small>Older</small>{older.title}</Link>}
        {newer && <Link href={`/articles/${newer.slug}`} className="newer"><small>Newer</small>{newer.title}</Link>}
      </nav>
      <section className="comments" aria-label="Comments"><Comments /></section>
    </article>
  );
}
