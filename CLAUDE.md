# CLAUDE.md

Context and ground rules for AI coding assistants (and humans) working in this
repository. Keep this file up to date when conventions change.

## What this project is

**Aquora** is a static, client-rendered **SPA** encyclopedia for **freshwater**
aquatic life (fish, plants, invertebrates). Two core capabilities:

1. **Browse / look up** species and their care requirements.
2. **Check compatibility** of a mix of species before combining them in a tank.

There is **no backend yet**. Content comes from static seed data in
`src/lib/data`. A dedicated content **API** will be added later; the code is
structured so that swap touches one file (see "The API seam" below).

## Tech stack

- **SvelteKit** + **Svelte 5** (runes mode is enforced — use `$state`, `$derived`, `$props`, etc.).
- **TypeScript** everywhere.
- **Static SPA**: `@sveltejs/adapter-static` with an `index.html` fallback. Rendering config lives in `vite.config.ts` (there is intentionally **no `svelte.config.js`**). `src/routes/+layout.ts` sets `ssr = false` and `prerender = false`.
- **Tailwind CSS v4** (config is CSS-first in `src/routes/layout.css`; `@tailwindcss/typography` and `@tailwindcss/forms` are enabled). No `tailwind.config.js`.
- **svelte-i18n** for i18n (`en` default, `es`).
- **pnpm** for package management. **Vitest** for unit/component tests, **Playwright** for e2e.

## Golden rules

- **Language:** all code, comments, docs and commit messages are in **English**. Only user-facing strings are translated, and those live in locale JSON files — never hard-code user-facing text in components.
- **Document with TSDoc:** every exported function/type/interface/class/const gets a `/** … */` TSDoc comment; components get a `<!-- @component … -->` comment. Use `@param name - desc`, `@returns`, `@throws`, `@remarks`, `@example`, `{@link}` — never put types in tags. Syntax is enforced by `eslint-plugin-tsdoc`. Full rules in `docs/CONVENTIONS.md`.
- **Runes only:** this is Svelte 5. Do not use legacy `export let`, `$:` reactive statements, or stores-as-props patterns for component state.
- **Keep the domain pure:** business logic in `src/lib/domain` must not import Svelte, SvelteKit or any UI/browser API. It stays framework-agnostic and unit-tested.
- **Go through the repository:** UI and pages read data via `speciesRepository` (`$lib`), never by importing seed data directly.
- **Import from `$lib`** for shared code (`import { checkCompatibility } from '$lib'`) rather than deep relative paths where a barrel export exists.
- **Style with semantic color tokens:** use role-based utilities (`bg-surface`, `text-content`, `border-border`, `text-primary`, …), never literal color scales (`bg-slate-900`, `text-teal-600`) or `dark:*` color variants. Tokens are theme-aware and defined once in `src/routes/layout.css`; add or change colors there, not in components. Full list in `docs/CONVENTIONS.md`.
- **Name files by convention:** components `PascalCase.svelte`; all other TS/JS modules and folders `kebab-case`; lean on the folder for context (`domain/compatibility/engine.ts`); dotted role suffixes only for cross-cutting kinds (`.seed.ts`, `.spec.ts`, `.e2e.ts`). SvelteKit route files and root configs keep their mandated names. Enforced by `eslint-plugin-check-file`; full table in `docs/CONVENTIONS.md`.

## Directory map

```
src/lib/components/  Reusable components, grouped by area (layout/, common/, …).
  common/            Generic UI primitives (buttons, inputs, …); see docs/CONVENTIONS.md.
src/lib/data/        Seed data (species.seed.ts) + species-repository.ts (the API seam).
src/lib/domain/      Pure domain model & logic.
  species/           Species types.
  compatibility/     Compatibility rule engine + its unit tests.
src/lib/i18n/        svelte-i18n setup + locales/{en,es}.json.
src/lib/theme/       Centralized light/dark theme controller (the API seam for colors).
src/lib/utils/       Small pure helpers.
src/routes/          Pages and their +page.ts load functions.
e2e/                 Playwright tests (*.e2e.ts).
docs/                Longer-form docs.
```

## The API seam

`src/lib/data/species-repository.ts` defines a `SpeciesRepository` interface and
a `LocalSpeciesRepository` backed by seed data. When the API arrives:

1. Add an `HttpSpeciesRepository` that calls it (base URL from `PUBLIC_API_BASE_URL`).
2. Swap the exported `speciesRepository` instance.

Pages/components should not need any changes. Repository methods are async so
this stays transparent.

## Testing conventions

- **Unit / component tests** live next to the code as `*.spec.ts` (server env) or `*.svelte.spec.ts` (browser/component env). See `vite.config.ts` `test.projects`.
- **E2E tests** live in `e2e/` as `*.e2e.ts` and run against a production build.
- The compatibility engine is the highest-value thing to test — keep its coverage strong.

## Before you finish a change

Run and make sure these pass:

```sh
pnpm lint        # prettier + eslint
pnpm check       # svelte-check (types)
pnpm test:unit -- --run
```

For anything touching the build/output, also `pnpm build`.
