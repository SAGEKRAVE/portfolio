import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";
import { site } from "@/config/site";
export const metadata = pageMetadata("About", site.description, "/about");

export default function AboutPage() {
  return <>
    <section className="page-intro wrap"><div className="breadcrumb">KRAVE <b>/</b> ABOUT</div><div className="intro-columns"><h1>Learning by doing.<br /><em>Thinking in systems.</em></h1><p>I’m an independent learner focused on applied IT and a future in software development. My interests sit where software, computer systems, and creative technology meet.</p></div></section>
    <section className="about-content wrap">
      <article className="info-card about-story"><span className="eyebrow accent">THE INTRODUCTION</span><h2>Technology is most interesting when it solves something real.</h2><p>My path into technology has been shaped by curiosity and practical experimentation. I enjoy understanding how computers and applications work, exploring tools that make everyday workflows better, and turning a broad idea into a clear set of requirements.</p><p>My current direction is software development and applied IT. I’m strengthening programming foundations while continuing to explore hardware, operating systems, networking, and creative tools. I value steady progress over claiming expertise before it has been earned.</p><div className="tag-list"><span>Applied IT</span><span>Software direction</span><span>Independent learning</span></div></article>
      <aside className="info-card glance-card"><span className="eyebrow accent">AT A GLANCE</span>{[["Public identity", "KRAVE"], ["Career direction", "Software development"], ["Core interests", "Software & systems"], ["Learning style", "Practical / iterative"], ["Creative interests", "Design, 3D & CGI"]].map(([k,v])=><div className="glance-row" key={k}><span>{k}</span><b>{v}</b></div>)}</aside>
      <article className="info-card learning-path"><span className="eyebrow accent">A LEARNING PATH, NOT A LIST OF CLAIMS</span>{[["FOUNDATIONS", "Building a clearer technical base", "Revisiting programming fundamentals and developing a stronger understanding of how software is structured and how it behaves."], ["PRACTICE", "Exploring real systems", "Hands-on personal work with desktop hardware, operating systems, configuration, networking concepts, and local AI tools."], ["DIRECTION", "Moving toward software engineering", "Developing the knowledge and project experience needed to turn ideas into reliable, usable applications."]].map(([a,b,c])=><div className="timeline-row" key={a}><span>{a}</span><i /><div><h3>{b}</h3><p>{c}</p></div></div>)}</article>
      <article className="info-card"><span className="eyebrow accent">WHAT MATTERS IN THE WORK</span><h3>Clarity before complexity</h3><p>Good solutions begin with a clear understanding of the problem. I prefer choosing tools for a reason, keeping scope realistic, and making the result understandable to the person using it.</p></article>
      <article className="info-card"><span className="eyebrow accent">OUTSIDE THE CODE</span><h3>Creative and technical curiosity</h3><p>Gaming, anime and manga, visual design, photography, 3D/CGI, and the wider world of PC technology all feed into an interest in how digital experiences are made.</p></article>
    </section>
    <div className="about-link wrap"><Link className="text-link" href="/experience">View experience &amp; background <ArrowUpRight size={15} /></Link></div><CtaPanel title="See the ideas and systems that shape this journey." />
  </>;
}
