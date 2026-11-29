import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/content/portfolio";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/projects", "/skills", "/background", "/experience", "/interests", "/contact", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, site.origin).toString(), lastModified: new Date() }));
}
