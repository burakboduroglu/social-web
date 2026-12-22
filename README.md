<div align="center">

<img src="public/assets/social-web-mark.svg" alt="social-web logo" width="128">

# social-web

**An invite-only place for conversations and communities, built on Supabase.**

[**Install →**](#install)

[![CI](https://img.shields.io/github/actions/workflow/status/burakboduroglu/social-web/ci.yml?branch=main&label=ci&style=flat-square)](https://github.com/burakboduroglu/social-web/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/burakboduroglu/social-web?style=flat-square)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/burakboduroglu/social-web?style=flat-square)](https://github.com/burakboduroglu/social-web/commits)

![React](https://img.shields.io/badge/React-19-000?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-000?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-000?style=flat-square&logo=vite)
![Bun](https://img.shields.io/badge/Bun-runtime-000?style=flat-square&logo=bun)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%C2%B7%20Postgres%20%C2%B7%20Storage-000?style=flat-square&logo=supabase)
![Drizzle](https://img.shields.io/badge/Drizzle-ORM-000?style=flat-square&logo=drizzle)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-000?style=flat-square&logo=tailwindcss)
![Invite only](https://img.shields.io/badge/sign--up-invite_only-000?style=flat-square)

</div>

---

<div align="center">

<img src="docs/screenshots/feed-desktop.png" alt="social-web home feed with sidebar navigation, the composer, posts and community discovery" width="900">

<sub>Current desktop interface captured locally with fictional profiles, posts and communities.</sub>

</div>

social-web brings posts, replies and communities into a dark, X-style interface.
React and TanStack Router handle the browser; a Bun API uses Drizzle to query
Supabase Postgres. Auth and file storage live in the same Supabase project.

## What it is

Join with an **invitation code**, confirm your email and complete your profile.
Share text, emoji, a GIF or up to four images, reply to a conversation, save posts
and follow people through user search. Community feeds keep related conversations together.

The interface uses a **flat feed, neutral dividers and responsive navigation**.
Tabs update their content without remounting the composer or navigation. Page
transitions show a small in-content spinner while keeping the surrounding layout
in place. Pixelarticons, pixel illustrations and seeded fallback avatars share a
consistent visual style. Compact menus and search suggestions support keyboard
navigation. GIF and emoji selectors open as floating panels without moving the
composer or feed. Post details separate the content, date, engagement and inline
reply form. Community destinations appear above the author. Publishing confirms
with a short toast at the top of the screen. Illustrated empty states explain
where to start; error screens distinguish missing pages, connection failures and
temporary service limits.

## Highlights

| Feature | How it works |
| --- | --- |
| **Invitation-only registration** | An Auth database trigger validates and consumes a hashed invitation atomically, including direct Auth API calls. |
| **Conversations** | Paginated feeds, replies, likes, private bookmarks and distinct repost/share actions. |
| **Community reposts** | Current members can repost community roots. Profiles recheck viewer/actor membership and source visibility; owners can undo after leaving. Replies are excluded. |
| **Communities** | Create a community, join one, publish to its feed and browse its members. Owners can edit its description. |
| **Profiles** | Onboarding, avatars, searchable profiles, follow counts/lists, and posts/replies tabs. |
| **Rich posts** | Searchable emoji, 14 bundled animated reaction GIFs, personal uploads, four-image attachments with alt text and a keyboard viewer, readable links, automatic page previews and YouTube/Spotify embeds. No GIF provider API key. |
| **Activity** | Durable reply, like and follow notifications, category filters, explicit read controls and an unread badge. |
| **Following** | Chronological personal originals and attributed reposts, with stable snapshot/cursor pagination. |
| **Private Lists** | Curate accounts independently of following, manage members and browse their personal posts/reposts in a private paginated timeline. |
| **Saved Searches** | Save a query with its Posts, People or Communities tab, rerun it from More, and remove it. Case/whitespace duplicates share one record per owner/tab. |
| **Jobs** | Owner draft/publish/edit/close flows, search/filter pages, private saves and HTTPS application links to external sites. |
| **Articles** | Private text drafts, preview, publish and versioned editing with stable reader URLs. |
| **Text drafts** | Explicitly save composer text, resume from a private library, and clear the saved draft only after successful publication. Attachments remain session-only. |
| **Preferences** | Private reduced-motion, default feed and notification category settings; explicit URL filters take precedence. |
| **Creator analytics** | Counts from recorded owned posts, likes, replies, reposts and current followers, with optional post-date filtering. |
| **Community events** | Current members browse events and external meeting links, set private RSVP, and manage their own events. |
| **Database-enforced ownership** | Verified Auth identities and transaction-local roles preserve RLS through the Drizzle connection. |
| **One responsive layout** | Three columns on desktop, compact navigation on smaller screens and a mobile bottom bar. |
| **Useful error states** | Themed illustrations, retry actions and `Retry-After` countdowns for rate limits and service failures. |

## Install

Requires Bun, the Supabase CLI and a Supabase project.

```sh
git clone https://github.com/burakboduroglu/social-web.git
cd social-web
bun install
```

Create an ignored `.env` with the three Supabase settings plus the optional
Turnstile site key:

```dotenv
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLIC_KEY
DATABASE_URL=postgresql://postgres.YOUR_PROJECT_REF:YOUR_URL_ENCODED_PASSWORD@YOUR_POOLER_HOST:6543/postgres
TURNSTILE_SITE_KEY=YOUR_TURNSTILE_SITE_KEY
```

Copy the shared transaction-mode pooler connection string from Supabase.
Percent-encode reserved characters in the database password. The CLI login does
not recover that password. Only the URL, publishable key and Turnstile site key
reach the browser; `DATABASE_URL` stays in the Bun process.

To require Cloudflare Turnstile on sign-up and sign-in, enable CAPTCHA protection
under Authentication → Attack Protection in Supabase with the Turnstile secret
key, then restart the API. The site key is served by `/api/config`; when it is
absent the widget stays hidden.

Cloudflare only accepts FQDNs in a widget's hostname allowlist, so `localhost`
cannot be added. For local development use Cloudflare's always-pass test pair:
site key `1x00000000000000000000AA` in `.env` and secret
`1x0000000000000000000000000000000AA` in Supabase. Restore the real keys before
deployment, otherwise the challenge always passes.

```sh
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push --linked
supabase config diff --project-ref YOUR_PROJECT_REF
supabase config push --project-ref YOUR_PROJECT_REF
bun run db:check
bun run dev
```

`bun run dev` serves the app at `http://127.0.0.1:5173` and the API at
`http://127.0.0.1:3001`. It stops a previous social-web dev server on those ports
first. If another program already holds either port, the command exits instead of
moving to the next port. Local Auth callbacks for 5173 and 3001 are declared in
`supabase/config.toml`.

The current development project is **social-web**, ref
`wmheubrkrqpaxmsvlqmw`, with pooler host
`aws-1-eu-central-1.pooler.supabase.com`. Restart the dev server after editing `.env`.

## Invitations

Create a code as the project operator:

```sh
bun run db:invite          # One use, expires in 7 days
bun run db:invite 14 5     # Five uses, expires in 14 days
```

The code is displayed once; only its SHA-256 hash is stored. Missing, expired,
revoked and exhausted codes reject account creation. A code is consumed when the
account is created, before email confirmation; deleting an account does not refund
it. Plaintext codes are removed from Auth metadata.

Email confirmation uses Supabase's built-in provider and PKCE. Open the link in
the browser used to sign up; when confirming elsewhere, sign in manually.
Delivery and rate limits are those of the configured Supabase email provider.

## Stack

React 19, TanStack Router and Vite for the browser. Tailwind and shadcn/Radix
primitives for controls. Bun for the API and package management. Drizzle and
postgres-js for SQL, Supabase for Auth, Postgres and Storage. Emoji Mart loads
on demand; YouTube and Spotify use native embeds instead of player SDKs.

## How it works

```text
browser ──▶ React + TanStack Router       navigation, forms, responsive UI
        ├─▶ Supabase Auth                email/password and sessions
        ├─▶ Supabase Storage             avatars and personal GIF uploads
        └─▶ /api                         verifies the bearer token
              └─▶ Drizzle + Postgres     transaction-local identity + RLS
                    └─▶ Supabase Postgres
```

Vite proxies `/api` to port 3001 in development. The app is built to run as one
Cloudflare Worker that serves the built frontend and the same API, with Postgres
reached through Hyperdrive, because Workers cannot verify Supabase's private
database CA. It is not deployed at the moment; see [deployment](docs/deployment.md).
The Hyperdrive origin must be Supabase's session pooler on port 5432: Hyperdrive
pools connections itself, and the transaction pooler answers it with
`58000 Tried to recycle a connection still in a transaction`.
A static-only host is not sufficient for this architecture.

SQL migrations are the source of truth for schema, policies and Auth triggers.
Drizzle models provide typed queries; do not replace the migrations with
`drizzle-kit push`, which does not represent all Supabase security policies.

## Security and storage

Each API request verifies its bearer token with Supabase Auth. Database work runs
inside a transaction with verified claims and the `authenticated` role, so pooled
connections do not leak one user's identity into another request. Prepared
statements are disabled for transaction-mode pooling.

Invitation tables are private to the operator. Social data requires authentication.
Storage objects are public for rendering, while upload/delete policies restrict
writes to the owner's UUID folder. Avatars accept JPEG, PNG or WebP up to 5 MB;
the GIF library accepts GIF files up to 5 MB.

## Project layout

```text
src/        React UI, TanStack Router routes and pages
server/     Authenticated JSON API and Drizzle queries
shared/     Response contracts used by both sides
worker/     Cloudflare Worker entry point
supabase/   SQL migrations, email templates and local config
scripts/    Dev process, invitations and database checks
tests/      PGlite database, RLS, API and UI helper tests
e2e/        Playwright smoke test
public/     Static assets and the bundled GIF catalog
docs/       Deployment, architecture, specs and plans
```

## Development

```sh
bun run dev          # Vite + Bun API
bun run typecheck
bun run lint         # Biome, lint only (no formatter)
bun test             # PGlite database/RLS/API tests and UI helper tests
bun run test:e2e     # Playwright smoke test (once: bunx playwright install chromium)
bun run build
bun run start        # Bun server for the built app at http://127.0.0.1:3001
bun run db:check      # Live feature-table, RLS/policy and read-grant check
bun run db:studio    # Operator database inspection
```

Tests execute the actual SQL migrations in PGlite and exercise invitation
consumption, row ownership, pooled identities, Storage policies, API queries,
media URL parsing and error classification.

The app is not deployed at the moment, and pushing to `main` deploys nothing.
`supabase/config.toml` keeps only the local development URLs. Before any
deployment, apply migrations and set the Supabase Auth Site URL and redirect
allow list to the Worker origin (`https://<origin>/auth/confirm`). See [deployment](docs/deployment.md) and
[architecture and migration notes](docs/supabase-migration.md).

## Current boundaries

Legacy accounts and posts are not imported. Password recovery, OAuth, private
messages and email/password editing are not implemented. Community member lists
currently show up to 100 people. Activity has no historical backfill or browser push.
Unsent composer text stays transient unless explicitly saved to the private
draft library. Saved drafts persist across sessions; images are not included.
The GIF picker searches a small bundled reaction catalog and your own uploads;
it does not search the wider internet. Page previews depend on publicly reachable
HTTP pages with usable metadata and may fall back to a plain link. Their bounded,
cached fetches validate public addresses and redirects; preview images are fetched
by the server rather than loaded from unverified third-party URLs in the browser.

Image attachments use a separate public `post-images` bucket. Unpublished images
are accessible to anyone with their URL. Each JPEG/PNG/WebP is limited to 5 MiB;
server validation checks container structure, dimensions and stored-byte checksum,
but does not fully decode compressed pixels. Published images cannot be replaced
or deleted while referenced. `POST /api/media/images/cleanup` with `{}` retries up
to 20 of the caller's unreferenced uploads older than 24 hours, plus pending failed
cleanup attempts. This is an explicit operation, without an automatic scheduler.

The October 1 features require all thirteen `20261001` migrations before deployment.
Private Lists and Saved Searches add `202610010006` and `202610010007`; apply
these before visiting their new routes. Lists are owner-only, without sharing,
subscriptions or Home pins. Saved searches rerun on demand without alerts.
Community reposts add `202610010008`; see the [audience contract](docs/specs/2026-10-01-community-reposts.md).
Jobs, Articles, text drafts, preferences and events add migrations `009`–`013`.
Jobs and Articles are direct desktop destinations; the mobile More menu keeps
them accessible alongside the other tools. Native job applications, rich article
media, scheduled publication and native audio remain outside this release.
See the [medium feature specification](docs/specs/2026-10-01-medium-features.md),
[integration validation](docs/design/2026-10-01-medium-features-review.md), and
[deferred costly features](docs/specs/2026-10-01-deferred-costly-features.md).
See the [implementation specification](docs/specs/2026-10-01-x-inspired-social-experience.md)
and [validation record](docs/design/2026-10-01-implementation-review.md).
The sidebar expansion is described in the [feature plan](docs/plans/2026-10-01-lists-and-saved-searches.md)
and [validation record](docs/design/2026-10-01-sidebar-expansion-review.md).

## Credits

Interface icons use the MIT-licensed
[Pixelarticons](https://github.com/halfmage/pixelarticons) library. Active illustrations
are native pixel UI components; retained legacy unDraw assets have attribution in
[the illustration notes](src/assets/illustrations/README.md).
Bundled Google Noto Emoji animations use **CC BY 4.0**, independently of the app's
MIT license; sources, credits and license text are in [the GIF catalog notes](public/gifs/README.md).

## Contributing

Small, focused fixes are welcome; open an issue before building anything
substantial.

- [**Contributing guide**](CONTRIBUTING.md): setup, checks, commits, pull requests
- [**Code of conduct**](CODE_OF_CONDUCT.md): how we treat each other here
- [**Security policy**](SECURITY.md): how to report a vulnerability privately

## License

Released under the [MIT License](LICENSE).

<div align="center">
<sub>Built by <a href="https://github.com/burakboduroglu">Burak Boduroğlu</a></sub>
</div>
