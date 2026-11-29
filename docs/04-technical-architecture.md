# Technical architecture

Next.js App Router 16.4.6, React 19.3, TypeScript, Tailwind CSS 4, Motion for React, Lenis, and Lucide React. Pages are server-rendered/static where practical; only the header, scroll shell, and reveal wrapper need client behavior. Project detail pages use `generateStaticParams` and shared typed project data. Metadata, sitemap, robots, not-found, error, and loading conventions are App Router files.

No database or API routes are needed. This keeps the contact page honest and the application surface small. Security headers are defined in `next.config.ts`.
