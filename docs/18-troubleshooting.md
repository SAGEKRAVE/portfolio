# Troubleshooting

- **Node version rejected:** install Node.js 20.9+ and open a new terminal.
- **No free runner port:** stop an application you own using ports 3000–3010, then retry. The runner never kills an unrelated process.
- **Dependency install fails:** check network/npm access, then run `npm ci` and inspect the first npm error.
- **Broken canonical sitemap:** set `NEXT_PUBLIC_SITE_URL` to the deployed origin and rebuild.
- **Images missing:** ensure the WebP exists at `public/assets/images/profile/krave-profile.webp` and filename casing matches.
- **Stale development lock:** `.next/runner.lock` is runtime-only; first confirm the runner process is no longer active before removing the stale lock file.
