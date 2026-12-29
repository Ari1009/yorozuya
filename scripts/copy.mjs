// Puts Postgres where the browser can load it. Runs before every build.
import { cpSync, mkdirSync, readdirSync } from "node:fs";

const from = "node_modules/@electric-sql/pglite/dist/", to = "public/run/pg/";
mkdirSync(to + "contrib", { recursive: true });
const files = readdirSync(from).filter((f) => /^(index|chunk-.*)\.js$|^pglite\.(wasm|data)$|^initdb\.wasm$|^btree_gist\.tar\.gz$/.test(f));
for (const f of [...files, "contrib/btree_gist.js"]) cpSync(from + f, to + f);
