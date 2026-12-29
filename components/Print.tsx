import { covers } from "@/lib/covers";

/** A picture printed in two inks. The colour layer sits slightly off, like a real two-colour print. */
export function Print({ name, alt = "", eager = false }: { name: string; alt?: string; eager?: boolean }) {
  const load = eager ? "eager" : "lazy", weather = covers[name].weather;
  return (
    <span className="print">
      <img className="ink" src={`/covers/${name}-ink.webp`} alt="" loading={load} width={760} height={760} />
      <img src={`/covers/${name}-navy.webp`} alt={alt} loading={load} width={760} height={760} />
      {weather && <span className={`weather ${weather}`} aria-hidden="true" />}
    </span>
  );
}
