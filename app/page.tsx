import { Credit } from "@/components/Credit";
import { Print } from "@/components/Print";
import { Shelf } from "@/components/Shelf";
import { posts, showDate } from "@/lib/posts";
import { site } from "@/lib/site";

export default function Home() {
  const cards = posts.map((p, i) => ({
    slug: p.slug, title: p.title, excerpt: p.excerpt, tags: p.tags, minutes: p.minutes, cover: p.cover, when: showDate(p.date), no: posts.length - i, runs: /^```\S+ .*(run|demo=)/m.test(p.body),
    text: [p.title, p.excerpt, ...p.tags, p.body].join(" ").toLowerCase(),
  }));
  return (
    <>
      <div className="noren" aria-hidden="true">{[..."よろずや"].map((k) => <span key={k}><b>{k}</b></span>)}</div>
      <section className="hero">
        <div>
          <h1 aria-label="Yorozuya">{[..."Yorozuya"].map((l, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 60}ms` }}>{l}</span>)}</h1>
          <p className="lead">{site.line}</p>
          <p>I’m Arihant, a backend engineer in Mumbai. A yorozuya is a Japanese shop that does a bit of everything, and so do I. A lot of the code here runs right on the page, so go ahead and break it.</p>
          <p className="row"><a className="button" href="#posts">Read the posts</a><a href={site.portfolio}>See my work</a></p>
        </div>
        <div><Print name="shops" alt="Two women in kimono walking down a street of shops, an old Japanese woodblock print" eager /><Credit name="shops" /></div>
      </section>
      <Shelf cards={cards} />
    </>
  );
}
