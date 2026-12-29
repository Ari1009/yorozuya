"use client";
import { useEffect } from "react";

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = "") => {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  return el;
};
const codeOf = (box: Element) => box.querySelector("code")!.textContent!;
const picture = /^https:\/\/\S+\.(png|jpe?g|gif|webp|svg)$/i;

/** One printed line. Links to pictures are shown as pictures. */
function line(text: string) {
  const row = make("div", "", "said");
  const words = text.split(" ");
  row.append(make("span", words.filter((w) => !picture.test(w)).join(" ")));
  for (const src of words.filter((w) => picture.test(w))) {
    const img = make("img");
    Object.assign(img, { src, alt: "Picture printed by the code", onerror: () => img.replaceWith(src) });
    row.append(img);
  }
  return row;
}

function table({ head, rows }: { head: string[]; rows: string[][] }) {
  if (!rows.length) return make("div", "No rows", "said quiet");
  const t = make("table"), row = (cells: string[], tag: "th" | "td") => { const r = make("tr"); r.append(...cells.map((c) => make(tag, c))); return r; };
  t.append(row(head, "th"), ...rows.map((r) => row(r, "td")));
  return t;
}

/** Adds the Copy button to code, and Run to the blocks that can run. */
export function CodeTools() {
  useEffect(() => {
    const undo: (() => void)[] = [];
    let postgres: Worker | undefined;

    for (const box of document.querySelectorAll<HTMLElement>("figure.code")) {
      const tools = make("div", "", "tools");
      const copy = make("button", "Copy");
      copy.onclick = async () => {
        try { await navigator.clipboard.writeText(codeOf(box)); copy.textContent = "Copied"; } catch { copy.textContent = "Could not copy"; }
        setTimeout(() => { copy.textContent = "Copy"; }, 1500);
      };
      tools.append(copy);
      box.append(tools);
      undo.push(() => tools.remove());

      const kind = box.dataset.run;
      if (!kind) continue;
      const run = make("button", "Run", "run"), out = make("div", "", "out");
      out.setAttribute("role", "log");
      out.setAttribute("aria-label", "Output");
      out.hidden = true;
      tools.append(run);
      box.after(out);
      const code = box.querySelector("code")!;
      if (kind !== "go") {
        code.setAttribute("contenteditable", "plaintext-only");
        code.setAttribute("spellcheck", "false");
        code.setAttribute("role", "textbox");
        code.setAttribute("aria-multiline", "true");
        code.setAttribute("aria-label", "Code you can change");
      }

      let worker: Worker | undefined, timer = 0;
      const rest = () => { clearTimeout(timer); run.textContent = "Run again"; box.classList.remove("running"); };
      const stop = (why?: string) => {
        worker?.terminate();
        if (worker === postgres) postgres = undefined;
        worker = undefined;
        if (why) out.append(make("div", why, "said bad"));
        rest();
      };
      run.onclick = () => {
        if (box.classList.contains("running")) return stop("Stopped");
        if (kind !== "sql") worker?.terminate();
        const wait = make("div", kind === "sql" && !postgres ? "Starting Postgres in your browser. The first time takes a few seconds." : "Starting", "said quiet");
        out.replaceChildren(wait);
        out.hidden = false;
        run.textContent = "Stop";
        box.classList.add("running");
        const w = kind === "sql" ? (postgres ??= new Worker("/run/sql.js", { type: "module" })) : new Worker(`/run/${kind}.js`);
        worker = w;
        const limit = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => stop("Stopped, because it took too long"), ms); };
        limit(kind === "js" ? 20_000 : 90_000);
        w.onerror = () => { wait.remove(); stop("This could not start. Check your connection and try again."); };
        w.onmessage = ({ data }) => {
          wait.remove();
          if (data.ready) limit(20_000);
          if (data.log !== undefined) out.append(line(data.log));
          if (data.table) out.append(table(data.table));
          if (data.error) out.append(make("div", data.error, "said bad"));
          if (out.childElementCount > 300) return stop("Stopped, because it printed too much");
          if (data.done) { rest(); if (!out.childElementCount && kind !== "js") out.append(make("div", "Done, nothing to show", "said quiet")); }
        };
        const setup = [...document.querySelectorAll<HTMLElement>(`figure.code[data-setup="${kind}"]`)].filter((s) => s.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).map(codeOf).join("\n");
        w.postMessage({ code: codeOf(box), setup, demo: box.dataset.demo });
      };
      undo.push(() => { clearTimeout(timer); worker?.terminate(); out.remove(); });
    }
    return () => { undo.forEach((f) => f()); postgres?.terminate(); };
  }, []);
  return null;
}
