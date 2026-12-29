// A real Postgres (PGlite) in the browser. Every run starts with an empty database.
import { PGlite } from "/run/pg/index.js";
import { btree_gist } from "/run/pg/contrib/btree_gist.js";

const opening = PGlite.create({ extensions: { btree_gist } });
opening.catch(() => {});
onmessage = async ({ data }) => {
  try {
    const db = await opening;
    postMessage({ ready: true });
    await db.exec("ROLLBACK; DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
    // One statement at a time, so what worked before an error is still shown.
    for (const sql of (data.setup + "\n" + data.code).split(/;[ \t]*(?:\n|$)/)) {
      if (!sql.replace(/--.*/g, "").trim()) continue;
      for (const r of await db.exec(sql)) if (r.fields.length) postMessage({ table: { head: r.fields.map((f) => f.name), rows: r.rows.map((row) => r.fields.map((f) => (row[f.name] === null ? "NULL" : row[f.name] instanceof Date ? row[f.name].toISOString() : String(row[f.name])))) } });
    }
  } catch (e) { postMessage({ error: String(e.message ?? e) }); }
  postMessage({ done: true });
};
