import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <div className="project-card-top"><span className="eyebrow">{project.number} / {project.category}</span><span className="project-status">{project.status}</span></div>
    <div className="project-visual" aria-hidden="true"><div className="visual-terminal"><span>{project.title.toUpperCase()}</span><small>{project.tags.join("　·　")}</small></div><div className="visual-orbit" /></div>
    <h3>{project.title}</h3><p>{project.summary}</p>
    <div className="project-card-bottom"><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link className="round-link" href={`/projects/${project.slug}`} aria-label={`Read about ${project.title}`}><ArrowUpRight size={17} /></Link></div>
  </article>;
}
