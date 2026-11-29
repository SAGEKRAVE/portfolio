# KRAVE portfolio

A responsive, multi-page personal portfolio for the public brand **KRAVE**. Its visual direction follows the supplied red-and-black references and centers on practical technology, systems, design, and ongoing learning.

## Run locally

On Windows, double-click `RUN-LOCAL.bat`, or run `./RUN-LOCAL.ps1` in PowerShell. The runner checks Node.js (20.9+), installs locked npm dependencies when `node_modules` is absent, chooses an available port from 3000–3010, starts the Next.js development server, and opens the browser when it responds. Keep the terminal open; press Ctrl+C to stop. It does not replace `.env` files or stop processes occupying other ports.

For manual use:

```powershell
npm ci
npm run dev
```

The project uses Next.js App Router, React, TypeScript, Tailwind CSS v4, Motion, Lenis, Lucide React, and ESLint. Use Node.js 20.19+, 22.13+, or 24+ for the selected ESLint release (Next.js itself requires 20.9+). See [docs/10-local-development.md](docs/10-local-development.md).

## Pages

- Home, About, Projects, Focus, Background, Experience, Interests, and Contact.
- Six project detail routes generated from typed content.
- Custom loading, error, and not-found states; SVG favicon, page-specific metadata/canonicals, robots, dynamic `sitemap.xml`, and `llms.txt`.
- JSON-LD `WebSite` and `Person` descriptions using only the public KRAVE brand and supported topic areas.

Project content and statuses live in `content/portfolio.ts`. Statuses distinguish a built personal utility from concepts, ongoing work, and exploration.

## Public-content policy

Only **KRAVE** is used as the public identity. The source profiles conflict on preferred name, current university enrollment/scholarship, customer-support employment, and language proficiency. The site therefore omits a prominent full legal name, present academic placement, formal employment claims, language claims, private family/location/administrative details, and unverifiable public links. The Contact page explains that no verified email or profile URL was provided; it does not pretend to deliver form submissions.

The `reference/` folder contains private source documents and design references. It is not in `public/` and is excluded from deployed website assets. Do not copy it into `public/`.

## Checks

```powershell
npm run typecheck
npm run lint
npm run build
```

See [docs/17-testing-and-qa.md](docs/17-testing-and-qa.md) for completed checks and limitations. These commands are not a substitute for browser/device or accessibility audits.

## GitHub automation

The public source repository uses GitHub Actions for lint, typecheck, production build, and dependency audit on pushes and pull requests. Push a `v*` tag to trigger a verified GitHub Release; publishing a release also builds a Docker image and publishes it to GHCR. Dependabot checks npm dependencies weekly and workflow actions monthly. See [CONTRIBUTING.md](CONTRIBUTING.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [SECURITY.md](SECURITY.md), [CONTRIBUTORS.md](CONTRIBUTORS.md), and [docs/22-github.md](docs/22-github.md).

The application is not published as an npm library. The container package is initially private until its visibility is explicitly changed in GitHub package settings. The MIT license covers original application source code only; it does not license the KRAVE identity or supplied portrait artwork.

### Container package

After a versioned GitHub Release is published, the release workflow publishes `ghcr.io/sagekrave/portfolio:<version>` and `:latest`. The package is private by default. To run an image, first set the `NEXT_PUBLIC_SITE_URL` and optional `NEXT_PUBLIC_CONTACT_EMAIL` repository Actions variables, then publish a release. Build-time public values are embedded in the application image; they cannot be changed with `docker run -e` after the image is built.

## Configuration and deployment

Copy `.env.example` to `.env.local` only when you need to set a canonical deployed URL. Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin before deployment so metadata and sitemap links are correct. There is no contact backend and no server secret is required. Deployment steps and security caveats are in `docs/12-deployment-guide.md` and `docs/13-security.md`.

`tools/cloudflared.exe` is a locally downloaded Cloudflare quick-tunnel client and is git-ignored. A temporary preview can be started with `cloudflared tunnel --url http://localhost:3000`. It is not production hosting: the link changes and stops when the tunnel process exits.

## Source archive

The user-provided profile docs and prompts are preserved in `reference/` and `prompts/source/`; originals remain in their original directories. Source provenance, chronology, and asset mapping are documented under `prompts/` and `reference/`.
