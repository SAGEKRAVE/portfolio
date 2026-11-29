# Security scope

No public API, authentication, cookies, file upload, or user-submitted input exists. The contact page has no form endpoint. Security headers configured are `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a restrictive `Permissions-Policy` for camera, microphone, and geolocation. Next.js escapes rendered text by default; content is local typed data.

This is not a full security audit. No penetration test, hosted configuration review, content-security policy validation, or ongoing vulnerability monitoring was performed. Re-run dependency audits and review host TLS, headers, secrets, and logs before production deployment. Do not describe the site as completely secure.
