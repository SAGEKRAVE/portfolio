import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() { return <section className="error-page wrap"><span className="eyebrow accent">404 / NOT FOUND</span><h1>This page went <em>off course.</em></h1><p>The page may have moved or may not exist.</p><Link className="button button-primary" href="/"><ArrowLeft size={16} /> Back home</Link></section>; }
