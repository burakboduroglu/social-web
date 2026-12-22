# Security Policy

## Supported versions

Only the current `main` branch is supported. There are no releases or maintenance
branches, and the app is not deployed at the moment.

## What social-web protects

Worth knowing before you report, and before you run it:

- **Authentication.** Each API request verifies its bearer token with Supabase
  Auth.
- **Row-level security.** Database work runs inside a transaction with verified
  claims and the `authenticated` role. The image ingestion and cleanup path in
  `server/post-media.ts` uses the owner connection, with explicit owner and path
  checks.
- **Invitations.** Sign-up needs an invitation code; only its SHA-256 hash is
  stored.
- **Public files.** Storage objects are public for rendering, including
  unpublished post images, to anyone with their URL.
- **Secrets.** `DATABASE_URL` stays in the server process. The Turnstile secret
  key belongs in the Supabase dashboard, never in this repository.

## Reporting a vulnerability

Please do **not** open a public issue for a security problem.

Report it privately in one of these ways:

1. **GitHub Security Advisories** — open a private draft advisory from the
   [Security tab](https://github.com/burakboduroglu/social-web/security/advisories/new).
   This is preferred.
2. **Email** — <info@burakboduroglu.com.tr>.

A useful report includes:

- What the issue is and where it lives (file, function, or dependency).
- Steps to reproduce, or a proof of concept.
- The impact you believe it has.
- Any suggested fix, if you have one.

## What to expect

This is a personal project maintained in spare time, so treat these as
intentions rather than guarantees: an acknowledgement within a few days, an
assessment of whether it is reproducible, and a fix on `main` if it is. You will
be credited unless you would rather not be.
