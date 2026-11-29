# Major rebuild, releases, and container package

This repository is not flagged as a GitHub fork. It began from a generated Next.js starter, then replaced the starter experience with the KRAVE portfolio, route/content system, design, documentation, and operations. The v0.2.0 release notes describe that large change explicitly.

Pushing a `v*` tag runs lint, typecheck, and production build before creating a GitHub Release. The same tag push starts the GHCR workflow, which builds from `Dockerfile`, adds OCI provenance and an SBOM, and tags the image with the release tag and `latest`. The container workflow can also be started manually from GitHub Actions.

The image is `ghcr.io/sagekrave/portfolio`. GitHub initially makes newly published packages private. The owner can change visibility in the package settings; making a package public is effectively irreversible, so this project does not change visibility automatically. The application is not an npm library, so no npm package is published.

`NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` are compile-time public values for a Next.js client build. Set them in repository Actions variables before publishing to bake the intended public origin and optional email into the image. The image runs the Next.js standalone server as an unprivileged user on port 3000. Next.js documents standalone output as its minimal traced production package: [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output). GitHub documents the `GITHUB_TOKEN` publication flow for GHCR: [Publishing container images](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images).
