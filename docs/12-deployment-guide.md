# Deployment

Deploy as a Node.js Next.js application on a host that supports the current Next.js release. Install with `npm ci`, set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin, then build with `npm run build` and start with `npm run start`. Configure TLS at the host and use the host's supported Node runtime. Static assets in `public/` are served by Next.js.

For a temporary public preview, Cloudflare Quick Tunnel can proxy the local production server with `cloudflared tunnel --url http://localhost:3000`. The generated hostname is random and expires when `cloudflared` stops; it has no production uptime guarantee. Use a named tunnel and a controlled domain for lasting service.

Before launch, verify the canonical domain, metadata, sitemap, mobile layouts, production logs, cache behavior, and security headers on the chosen host. No provider-specific deployment config is included because no provider was specified.
