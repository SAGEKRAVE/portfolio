# Environment variables

`.env.example` documents one optional value:

| Variable | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata and sitemap URLs | Only for deployment; defaults to local origin |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email address rendered as a `mailto:` link on Contact | Optional; leave unset until a public address is confirmed |

There are no API keys, server credentials, or contact provider credentials. `NEXT_PUBLIC_CONTACT_EMAIL` is intentionally public, not secret. Never put secrets in `NEXT_PUBLIC_*` variables. `.env*` files are ignored by git.
