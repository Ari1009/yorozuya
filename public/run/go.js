// Runs one of the Go programs from demos/go, built by scripts/go.sh.
importScripts("/run/wasm_exec.js");
let line = "";
const decoder = new TextDecoder();
fs.writeSync = (_, bytes) => {
  const lines = (line + decoder.decode(bytes, { stream: true })).split("\n");
  line = lines.pop();
  for (const l of lines) postMessage({ log: l });
  return bytes.length;
};
onmessage = async ({ data }) => {
  try {
    const go = new Go();
    go.argv = ["demos", data.demo];
    const file = await fetch("/run/demos.wasm");
    if (!file.ok) throw new Error("Could not load the program. Try again.");
    const { instance } = await WebAssembly.instantiate(await file.arrayBuffer(), go.importObject);
    postMessage({ ready: true });
    await go.run(instance);
    if (line) postMessage({ log: line });
  } catch (e) { postMessage({ error: String(e.message ?? e) }); }
  postMessage({ done: true });
};
