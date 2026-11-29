# Local development

Requirements: Node.js 20.19+, 22.13+, or 24+ and npm. Next.js itself requires Node.js 20.9+, but the selected ESLint 10 line supports Node.js 20.19+, 22.13+, and 24+. The checked environment used Node.js 26.13.1 and npm 11.20.0. `RUN-LOCAL.bat` and `RUN-LOCAL.ps1` delegate to `scripts/dev-runner.mjs`; `run-local.sh` is for Unix-like shells. The runner checks Node, lockfile dependencies, serializes duplicate runner instances with a lock, picks an available port in 3000–3010, starts Next, polls readiness, and opens the browser.

The runner does not take over occupied ports or require administrator privileges. If dependencies are absent, it uses `npm ci`. Stop with Ctrl+C. Manual commands: `npm ci`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`.
