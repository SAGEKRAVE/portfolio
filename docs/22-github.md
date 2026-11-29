# GitHub repository and automation

The source repository is public as `SAGEKRAVE/portfolio`. CI runs on pushes and pull requests to `main`: `npm ci`, lint, typecheck, production build, and a production dependency audit. Version tags beginning with `v` trigger the release workflow, which verifies the project and creates a GitHub Release with generated notes. Dependabot checks npm dependencies weekly and GitHub Actions monthly.

This repository is an application, not an npm library. It is not published to GitHub Packages or npm. GitHub's automatically generated source archives are the release artifact; deployment remains a separate step. A GitHub Pages workflow is not configured because this Next.js app uses server-rendered sitemap/robots routes and expects a Node.js runtime. Original personal documents, source screenshots, and `cloudflared.exe` are git-ignored.
