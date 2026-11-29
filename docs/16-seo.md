# SEO

Root and page-specific metadata are set through Next.js Metadata API, including canonical URLs, descriptions, keywords, Open Graph, and Twitter summary metadata. `app/icon.svg` supplies the favicon. `app/sitemap.ts` and `app/robots.ts` use the configured site origin; `public/llms.txt` gives answer engines concise, factual site context. JSON-LD describes the `WebSite` and public brand without inventing a legal name, employer, credentials, or social identities.

Set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS origin before a production build. For the current temporary preview, the build uses the quick-tunnel origin. Quick-tunnel URLs are temporary; replace the origin for a lasting deployment. No Open Graph image is configured.
