import type { Metadata } from "next";
import { site } from "@/config/site";
import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: { default: site.title, template: "%s · KRAVE" },
  description: site.description,
  applicationName: "KRAVE",
  keywords: site.keywords,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, type: "website", siteName: "KRAVE", locale: "en_US", url: "/" },
  twitter: { card: "summary", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "KRAVE", description: site.description, url: site.origin, inLanguage: "en" },
      { "@type": "Person", name: "KRAVE", description: "Independent learner exploring applied IT, software, computer systems, and creative technology.", knowsAbout: ["Software development", "Computer systems", "Applied information technology", "PC hardware", "Networking fundamentals", "Visual design", "Creative technology"] },
    ],
  };
  const safeStructuredData = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return <html lang="en" data-scroll-behavior="smooth"><head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeStructuredData }} /></head><body><SiteShell>{children}</SiteShell></body></html>;
}
