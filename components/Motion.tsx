"use client";
import { useEffect } from "react";

/** Tells the styles where the mouse is and how far down the page we are, and marks things as they come into view. */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement, set = (k: string, v: number) => root.style.setProperty(k, v.toFixed(3));
    let x = 0, y = 0, frame = 0;
    const draw = () => {
      frame = 0;
      set("--mx", x);
      set("--my", y);
      set("--read", scrollY / Math.max(1, root.scrollHeight - innerHeight));
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { x = (e.clientX / innerWidth) * 2 - 1; y = (e.clientY / innerHeight) * 2 - 1; ask(); } };
    const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }, { rootMargin: "0px 0px -8% 0px" });
    const look = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => seen.observe(el));
    const added = new MutationObserver(look);
    look();
    added.observe(document.body, { childList: true, subtree: true });
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", ask, { passive: true });
    return () => { cancelAnimationFrame(frame); seen.disconnect(); added.disconnect(); removeEventListener("pointermove", move); removeEventListener("scroll", ask); };
  }, []);
  return null;
}
