import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { projects, focusAreas } from "@/content/portfolio";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata("KRAVE — Software, systems & practical technology", "A personal portfolio exploring software, computer systems and practical technology through learning and hands-on work.", "/");

export default function HomePage() {
  return <>
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="hero-kicker"><span /> PERSONAL PORTFOLIO <b>/</b> SOFTWARE &amp; APPLIED TECHNOLOGY</div>
        <h1>Curious about how things work.<br /><em>Driven to make them useful.</em></h1>
        <p className="hero-description">I explore software, computer systems, and practical technology through structured learning, hands-on experimentation, and ideas built around real problems.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/projects">Explore selected work <ArrowUpRight size={16} /></Link><Link className="button button-quiet" href="/about">A little about me <ArrowUpRight size={16} /></Link></div>
        <div className="hero-footnote"><span /> LEARNING BY UNDERSTANDING. GROWING BY BUILDING.</div>
      </div>
      <Reveal className="portrait-stage">
        <div className="portrait-halo" /><div className="portrait-frame"><Image src="/assets/images/profile/krave-profile.webp" alt="KRAVE profile illustration" width={900} height={675} priority /></div>
        <span className="orbit-label orbit-one"><i /> APPLIED TECHNOLOGY</span><span className="orbit-label orbit-two"><i /> SYSTEMS THINKING</span><span className="orbit-label orbit-three"><i /> CREATIVE EXPLORATION</span>
        <div className="orbit-caption"><span>CURIOSITY → PRACTICE</span><b>EST. IN PROGRESS</b></div>
      </Reveal>
      <a className="scroll-hint" href="#selected-work"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
    </section>

    <section className="section wrap" id="selected-work">
      <div className="section-head-row"><SectionHeading label="SELECTED EXPLORATIONS" description="A selection of projects, concepts, and technical explorations. Their status is stated clearly—an idea is not presented as a finished product.">Ideas shaped around <em>real use.</em></SectionHeading><Link className="text-link" href="/projects">View all projects <ArrowUpRight size={15} /></Link></div>
      <div className="project-grid">{projects.slice(0, 3).map((project, index) => <Reveal key={project.slug} delay={index * 0.07}><ProjectCard project={project} /></Reveal>)}</div>
    </section>

    <section className="section wrap">
      <SectionHeading label="AREAS OF CURIOSITY">A practical, <em>cross-disciplinary</em> mindset.</SectionHeading>
      <div className="focus-grid">{focusAreas.map((area) => <Reveal key={area.number}><article className="focus-card"><span className="eyebrow accent">{area.number} / {area.title.split(" ")[0].toUpperCase()}</span><h3>{area.title}</h3><p>{area.text}</p></article></Reveal>)}</div>
    </section>

    <section className="approach wrap">
      <div><span className="eyebrow accent">HOW I APPROACH THINGS</span><h2>Understand the problem before choosing the tool.</h2><p>The goal is not to collect technologies. It is to understand what a system needs to do, work within its constraints, and make thoughtful progress.</p><Link className="text-link" href="/background">Read the background <ArrowUpRight size={15} /></Link></div>
      <div className="approach-list"><article><b>01</b><div><h3>Start with the actual problem</h3><p>Define the outcome, constraints, and people who will use the result before settling on an implementation.</p></div></article><article><b>02</b><div><h3>Learn by experimenting</h3><p>Explore unfamiliar tools, test assumptions, and use small practical exercises to build understanding.</p></div></article><article><b>03</b><div><h3>Be honest about the stage</h3><p>Separate proven experience from working knowledge, experiments, and ideas that are still taking shape.</p></div></article></div>
    </section>
    <CtaPanel />
  </>;
}
