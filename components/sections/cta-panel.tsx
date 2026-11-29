import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaPanel({ title = "Have an interesting problem, idea, or project in mind?" }: { title?: string }) {
  return <section className="cta-panel wrap"><div><span className="eyebrow">CONTINUE THE CONVERSATION</span><h2>{title}</h2><p>Explore the work or review the available contact information.</p></div><Link className="button button-primary" href="/contact">Contact details <ArrowUpRight size={16} /></Link></section>;
}
