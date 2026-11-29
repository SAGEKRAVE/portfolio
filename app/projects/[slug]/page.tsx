import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/content/portfolio";
import { CtaPanel } from "@/components/sections/cta-panel";
import { pageMetadata } from "@/config/metadata";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = projects.find((item) => item.slug === slug);
  return project ? pageMetadata(project.title, project.summary, `/projects/${slug}`) : { title: "Project" };
}
export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const project = projects.find((item) => item.slug === slug); if (!project) notFound();
  return <><section className="project-detail-hero wrap"><Link className="text-link" href="/projects"><ArrowLeft size={15} /> All projects</Link><div className="breadcrumb">KRAVE <b>/</b> PROJECTS <b>/</b> {project.title.toUpperCase()}</div><div className="project-detail-title"><div><span className="eyebrow accent">{project.number} / {project.category}</span><h1>{project.title}</h1></div><span className="status-pill">{project.status}</span></div><p className="project-lede">{project.summary}</p></section><section className="detail-body wrap"><article className="detail-copy"><span className="eyebrow accent">OVERVIEW</span><p>{project.detail}</p></article><aside className="detail-side"><span className="eyebrow accent">CURRENT SCOPE</span>{project.display.map((line, i)=><div className="scope-line" key={line}><span>0{i+1}</span><b>{line}</b></div>)}<div className="tag-list">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></aside></section><CtaPanel title="Follow the work as it takes shape." /></>;
}
