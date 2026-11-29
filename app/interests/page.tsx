import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";
export const metadata = pageMetadata("Interests", "Technology, visual design, gaming, creative tools, and other interests that inform KRAVE's work.", "/interests");
const interests = [
  ["01 / TECHNOLOGY", "Understanding the machine", "PC components, system setup, operating systems, networking, and practical troubleshooting."],
  ["02 / CREATIVE WORK", "Making ideas visible", "Canva-based visual design, interface references, photography, and an interest in 3D and CGI."],
  ["03 / EXPERIMENTS", "Trying tools in context", "Local AI workflows, self-hosted media, game configuration, and small utilities."],
  ["04 / CULTURE", "Stories and play", "Gaming, anime and manga, and the creative communities built around them."],
];
export default function InterestsPage() { return <><section className="page-intro wrap"><div className="breadcrumb">KRAVE <b>/</b> INTERESTS</div><div className="intro-columns"><h1>Curiosity outside the <em>project brief.</em></h1><p>A few of the interests that keep feeding new questions about how technology is built and experienced.</p></div></section><section className="section wrap interest-grid">{interests.map(([label,title,text])=><article className="info-card" key={label}><span className="eyebrow accent">{label}</span><h2>{title}</h2><p>{text}</p></article>)}</section><CtaPanel /></>; }
