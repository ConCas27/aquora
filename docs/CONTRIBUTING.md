# Contributing

Thanks for working on Aquora! This guide covers the day-to-day workflow. For
_how the code should look_, see [`CONVENTIONS.md`](CONVENTIONS.md); for _how the
app is built_, see [`ARCHITECTURE.md`](ARCHITECTURE.md). For a condensed summary
of the project, stack and ground rules — the source of truth AI assistants read
— see [`PROJECT_CONTEXT.md`](../PROJECT_CONTEXT.md).

## Setup

```sh
corepack enable pnpm   # once, if pnpm isn't available
pnpm install
pnpm dev
```

## Workflow

1. Branch off `main`: `git checkout -b feat/short-description`.
2. Make your change. Add or update tests for anything in `src/lib/domain`.
3. Keep user-facing strings in the locale files (all languages).
4. Run the checks below and make them green.
5. Open a pull request describing the change and why.

## Checks (must pass before merge)

```sh
pnpm lint              # Prettier + ESLint
pnpm check             # svelte-check (types)
pnpm test:unit -- --run
pnpm build             # for changes affecting the build/output
pnpm test:e2e          # for changes affecting user journeys
```

CI runs the same steps (see `.github/workflows/ci.yml`).

To watch the e2e tests run — e.g. while debugging a failure — use
`pnpm test:e2e:headed` (visible browser) or `pnpm test:e2e:ui` (Playwright UI
with watch mode and time-travel). Pass extra flags via `pnpm exec playwright
test <flags>`; passing them through `pnpm test:e2e -- <flags>` does **not** work,
because the trailing `--` is forwarded to Playwright and the flags are ignored.

## Commit messages

- Written in **English**.
- Follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`.
  - Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `ci`.
  - Example: `feat(compatibility): flag hardness mismatches as caution`.
- Keep the summary imperative and under ~72 characters; add a body when the "why" isn't obvious.

## Pull requests

- Keep them focused and reasonably small.
- Describe what changed and why; link related issues.
- Note any follow-ups or intentional omissions.
