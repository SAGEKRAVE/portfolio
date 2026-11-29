# Contributing

Thanks for considering a contribution. Please open an issue first for substantial changes so scope and content accuracy can be agreed before implementation.

## Development setup

1. Install Node.js 24 or newer and npm.
2. Clone the repository and run `npm ci`.
3. Optionally copy `.env.example` to `.env.local` and set public values.
4. Run `npm run dev` or use `RUN-LOCAL.bat` on Windows.

## Before opening a pull request

- Keep changes focused and preserve the KRAVE visual system.
- Do not add private profile information, unverified credentials, invented contact details, or project claims.
- Do not commit `.env*` files, original reference images, profile documents, or credentials.
- Update documentation when behavior, dependencies, configuration, or deployment changes.
- Run `npm run lint`, `npm run typecheck`, and `npm run build`.
- Describe user-visible changes and any setup requirements in the pull request.

Dependencies are managed with npm and `package-lock.json`. Security issues should be reported privately through the repository's GitHub Security tab rather than opened as a public issue.
