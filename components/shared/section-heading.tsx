import type { ReactNode } from "react";

export function SectionHeading({ label, children, description }: { label: string; children: ReactNode; description?: string }) {
  return <div className="section-heading"><span className="eyebrow accent">{label}</span><h2>{children}</h2>{description && <p>{description}</p>}</div>;
}
