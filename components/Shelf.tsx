"use client";
import Link from "next/link";
import { useState } from "react";
import { Print } from "./Print";

export interface Card { slug: string; title: string; excerpt: string; tags: string[]; when: string; minutes: number; cover: string; no: number; text: string; runs: boolean }

/** The posts, with a search box and topics to narrow them down. */
export function Shelf({ cards }: { cards: Card[] }) {
  const [find, setFind] = useState("");
  const [topic, setTopic] = useState("");
  const topics = [...new Set(cards.flatMap((c) => c.tags))].sort();
  const words = find.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = cards.filter((c) => (!topic || c.tags.includes(topic)) && words.every((w) => c.text.includes(w)));
  return (
    <section id="posts" aria-labelledby="posts-title">
      <div className="bar">
        <h2 id="posts-title">Posts</h2>
        <input type="search" placeholder="Search posts" aria-label="Search posts" value={find} onChange={(e) => setFind(e.target.value)} />
        <div className="topics" role="group" aria-label="Topics">
          {["", ...topics].map((t) => <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t || "All"}</button>)}
        </div>
      </div>
      <p className="count" aria-live="polite">{(find || topic) && (shown.length ? `${shown.length} of ${cards.length} posts` : "Nothing here with those words. Try a shorter search.")}</p>
      <ul className="shelf">
        {shown.map((c) => (
          <li key={c.slug} className={`reveal${!find && !topic && c.no === cards.length ? " newest" : ""}`}>
            <Link href={`/articles/${c.slug}`} className="zine">
              <span className="cover"><b>No. {c.no}</b>{c.runs && <i>Has code you can run</i>}<Print name={c.cover} /></span>
              <span className="about"><h3>{c.title}</h3><p>{c.excerpt}</p><small>{c.when} · {c.minutes} min read</small></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
