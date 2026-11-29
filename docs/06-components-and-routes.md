# Components and routes

`SiteShell` provides Lenis when reduced motion is not requested, shared header/footer, and main landmarks. `SiteHeader` handles active routes and accessible mobile menu. `ProjectCard` and project detail pages share `content/portfolio.ts`. `Reveal` uses Motion's in-view animation and reduced-motion preference. `CtaPanel` links to the honest contact page.

Routes: `/`, `/about`, `/projects`, `/projects/[slug]` (six generated slugs), `/skills`, `/background`, `/experience`, `/interests`, `/contact`. System routes include `/robots.txt`, `/sitemap.xml`, 404, error, and loading UI.
