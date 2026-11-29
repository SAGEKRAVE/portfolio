import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";
export const metadata = pageMetadata("Contact", "Contact-channel status for KRAVE. No message form is provided without a verified delivery endpoint.", "/contact");
export default function ContactPage() {
  const hasEmail = Boolean(site.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contactEmail));
  return <>
    <section className="page-intro wrap"><div className="breadcrumb">KRAVE <b>/</b> CONTACT</div><div className="intro-columns"><h1>Open to a <em>good conversation.</em></h1><p>For project questions or a useful collaboration, use the public contact channel below.</p></div></section>
    <section className="section wrap contact-layout">
      <article className="info-card contact-card">
        <span className="eyebrow accent">CONTACT INFORMATION</span>
        {hasEmail ? <><h2>Send a note by email.</h2><p>Email is the current public contact channel. A message opens in your email app; it is not sent by this website.</p><a className="button button-primary contact-email" href={`mailto:${site.contactEmail}`}>Email KRAVE <span aria-hidden="true">↗</span></a></> : <><h2>No public contact channel is configured yet.</h2><p>A verified email or direct professional profile was not included in the source materials, so this page does not show a made-up address or a form that cannot deliver messages.</p><p>To enable the email link, set <code>NEXT_PUBLIC_CONTACT_EMAIL</code> to a public email address and rebuild the site.</p></>}
      </article>
      <aside className="contact-note"><span className="status-dot" /> {hasEmail ? "Public email available" : "Contact channel needs configuration"}</aside>
    </section>
    <CtaPanel title="Browse the work and follow along as it grows." />
  </>;
}
