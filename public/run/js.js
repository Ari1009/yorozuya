// Runs a reader's JavaScript away from the page. console.log goes back as text.
const show = (v) => { try { return typeof v === "string" ? v : v instanceof Error ? String(v) : JSON.stringify(v) ?? String(v); } catch { return String(v); } };
const log = (...parts) => postMessage({ log: parts.map(show).join(" ") });
for (const name of ["log", "info", "warn", "error"]) console[name] = log;
addEventListener("unhandledrejection", (e) => postMessage({ error: show(e.reason) }));
onmessage = async ({ data }) => {
  try { await new (async () => {}).constructor(data.setup + "\n" + data.code)(); } catch (e) { postMessage({ error: show(e) }); }
  postMessage({ done: true });
};
