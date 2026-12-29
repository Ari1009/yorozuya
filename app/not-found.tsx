import Link from "next/link";
import { Credit } from "@/components/Credit";
import { Print } from "@/components/Print";

export default function NotFound() {
  return (
    <section className="hero lost">
      <div><h1><span>Not here</span></h1><p className="lead">This page doesn’t exist, or it moved.</p><p className="row"><Link className="button" href="/">Go to the posts</Link></p></div>
      <div><Print name="moon" alt="A quiet bay with pine trees, an old Japanese woodblock print" eager /><Credit name="moon" /></div>
    </section>
  );
}
