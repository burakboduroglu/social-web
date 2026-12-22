# Contributing to social-web

Thanks for looking. social-web is a portfolio project: an invite-only social app
that is not deployed at the moment. Small, focused fixes are the most useful
contributions.

Before building anything substantial, open an issue and check the direction is
wanted.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

## Getting started

**Requirements:** [bun](https://bun.com). Running the app also needs the Supabase
CLI and a Supabase project; follow [Install](README.md#install). The tests run
against PGlite and the Playwright smoke test needs no Supabase.

```bash
git clone https://github.com/burakboduroglu/social-web.git
cd social-web
bun install
bun test
```

| Command             | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `bun run dev`       | Vite and the Bun API                              |
| `bun run typecheck` | `tsc --noEmit`                                    |
| `bun run lint`      | Biome, lint only (no formatter)                   |
| `bun test`          | PGlite database, RLS, API and UI helper tests     |
| `bun run test:e2e`  | Playwright smoke test                             |
| `bun run build`     | Typecheck, then the Vite build                    |
| `bun run db:check`  | Live table, RLS and grant check (needs `.env`)    |

For the smoke test, install the browser once with
`bunx playwright install chromium`. CI runs typecheck, lint, tests and the build,
plus the Playwright tests, on every pull request.

## Rules

- `supabase/migrations/` is the source of truth for schema, policies and
  triggers; never replace them with `drizzle-kit push`.
- Keep code comments and commit messages in English; user-facing UI copy is
  Turkish.
- Add or update tests when behaviour changes.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat: let members resend the confirmation email
fix: keep unfinished profiles inside onboarding
docs: describe the invitation flow
chore: tooling and dependencies
```

Use the imperative mood, keep the subject under ~72 characters, and put the
reasoning in the body when the change is not self-evident. No emoji.

## Pull requests

Branch from `main`, keep the change focused, and fill in the template. Say what
changed, why, and how you verified it.

Do not commit secrets, tokens, or machine-specific paths.

## Reporting

- **Bugs and ideas:** [the issue tracker](https://github.com/burakboduroglu/social-web/issues)
- **Vulnerabilities:** privately, per [SECURITY.md](SECURITY.md) — never as a public issue

Thank you for contributing.
