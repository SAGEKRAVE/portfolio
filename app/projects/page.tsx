import { projects } from "@/content/portfolio";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";
export const metadata = pageMetadata("Projects", "Practical projects, experiments, and ideas by KRAVE, with each project's stage clearly described.", "/projects");

export default function ProjectsPage() {
  return <><section className="page-intro wrap"><div className="breadcrumb">KRAVE <b>/</b> PROJECTS</div><SectionHeading label="PROJECTS & EXPLORATIONS" description="A record of practical work, ongoing experiments, and ideas still being shaped. Each project carries a status so its stage stays clear.">Ideas are only useful when they’re <em>made real.</em></SectionHeading></section><section className="section wrap project-grid project-grid-all">{projects.map((project, index)=><Reveal key={project.slug} delay={(index%3)*0.05}><ProjectCard project={project} /></Reveal>)}</section><CtaPanel /></>;
}
