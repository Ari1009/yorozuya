import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Dela_Gothic_One, Figtree, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { Credit } from "@/components/Credit";
import { Motion } from "@/components/Motion";
import { Print } from "@/components/Print";
import { ThemeButton } from "@/components/ThemeButton";
import { site } from "@/lib/site";
import "./globals.css";

const title = Bagel_Fat_One({ weight: "400", subsets: ["latin"], variable: "--title" });
const text = Figtree({ subsets: ["latin"], variable: "--text" });
const kana = Dela_Gothic_One({ weight: "400", preload: false, variable: "--kana" });
const code = JetBrains_Mono({ subsets: ["latin"], variable: "--code" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.author}’s blog`, template: `%s | ${site.name}` },
  description: `${site.line} By ${site.author}, a backend engineer in Mumbai.`,
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fbf4e4" }, { media: "(prefers-color-scheme: dark)", color: "#14163f" }] };

// Set before the page is drawn, so it never flashes the wrong colours.
const pickTheme = `document.documentElement.classList.add("js");document.documentElement.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${title.variable} ${text.variable} ${code.variable} ${kana.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: pickTheme }} /></head>
      <body>
        <a className="skip" href="#main">Skip to the page</a>
        <header className="top">
          <Link href="/" className="logo">Yorozuya</Link>
          <nav aria-label="Main">
            <Link href="/#posts">Posts</Link>
            <a href={site.portfolio}>Portfolio</a>
            <a href={site.art}>Art</a>
          </nav>
          <ThemeButton />
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="view"><Print name="panorama" /></div>
          <div className="foot">
          <p>Written by {site.author}</p>
          <ul>
            <li><a href={site.github}>GitHub</a></li>
            <li><a href={site.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${site.email}`}>Email</a></li>
            <li><a href="/feed.xml">RSS</a></li>
            <li><a href="https://github.com/sponsors/Ari1009">Sponsor</a></li>
          </ul>
          <Credit name="panorama" />
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
