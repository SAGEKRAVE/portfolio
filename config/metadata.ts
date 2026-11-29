import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · KRAVE`, description, type: "website", siteName: "KRAVE", locale: "en_US", url: path },
    twitter: { card: "summary", title: `${title} · KRAVE`, description },
    metadataBase: new URL(site.origin),
  };
}
