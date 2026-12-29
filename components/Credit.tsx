import { covers } from "@/lib/covers";

export function Credit({ name }: { name: string }) {
  const c = covers[name];
  return <p className="credit">Picture: <a href={c.from}>{c.title}</a>, {c.by}</p>;
}
