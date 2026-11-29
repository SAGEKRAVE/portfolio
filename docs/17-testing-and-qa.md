# Testing and QA record

Executed on 29 November 2026 in the provided workspace:

- `npm run typecheck` — passed.
- `npm run lint` — passed after removing an unused import and keeping generated files out of the workspace.
- `npm run build` — passed; Next.js statically generated all configured pages and six project details.
- `npm install` after updating ESLint — completed with 0 reported vulnerabilities at install time.
- Production HTTP smoke check — all 16 public routes (including six project details, robots, and sitemap) returned HTTP 200; expected anti-framing and content-type headers were present.
- Development launcher — checked Node/npm, read the npm lockfile, reported optional environment configuration, started the server, detected readiness, and opened the local browser without shell-injection warnings.
- SHA-256 comparison confirmed the archived profile documents and prompt files match their supplied originals.
- Cloudflare production preview — the public home, About, project detail, SVG icon, sitemap, robots, and `llms.txt` endpoints all returned HTTP 200; sitemap and canonical metadata used the public tunnel origin.

Not completed: visual browser/device inspection, Lighthouse, automated accessibility checks, and formal security review. Do not treat the completed build or HTTP smoke check as proof of these checks.
