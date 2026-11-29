import Link from "next/link";
import { navigation } from "@/config/site";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-grid wrap">
      <div><Link className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true"><i /><i /></span><span className="brand-copy"><strong>KRAVE</strong></span></Link><p>A personal space for exploring software, systems, and practical technology.</p></div>
      <div><span className="eyebrow">EXPLORE</span>{navigation.slice(1, 4).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div><span className="eyebrow">ELSEWHERE</span><Link href="/contact">Contact</Link></div>
      <p className="footer-note"><span className="status-dot" /> Curiosity, translated into practice.</p>
    </div>
    <div className="footer-bottom wrap"><span>© 2026 KRAVE. All rights reserved.</span><span>Designed with intent <b>·</b> Built for the web</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
