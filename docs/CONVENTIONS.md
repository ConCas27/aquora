# Coding conventions

These are the practices we follow in this repo. Most are enforced automatically
by Prettier, ESLint, `svelte-check` and the EditorConfig; the rest are
judgment-based and live here.

## Language

- **English only** in code, comments, docs and commit messages.
- **No hard-coded user-facing strings.** Every string a user can see goes through i18n (`$_('some.key')`) and is defined in every locale file. See [`I18N.md`](I18N.md).

## Formatting & linting

- Formatting is owned by **Prettier** (`prettier.config.js`): tabs, single quotes, no trailing commas, 100-char width. Do not fight it — run `pnpm format`.
- **ESLint** (`eslint.config.js`) catches correctness issues. Fix warnings rather than suppressing them; if a rule genuinely must be disabled, do it narrowly with a comment explaining why.
- Import shared code from the **`$lib`** barrel where an export exists, instead of deep relative paths.

## TypeScript

- `strict` mode is on. Avoid `any`; prefer precise types, `unknown` + narrowing, or generics.
- Model the domain with explicit types and unions (see `src/lib/domain/species/types.ts`). Types are documentation — keep them expressive.
- Keep public function signatures typed explicitly, even when inference would work, at module boundaries.

## Svelte 5 (runes)

- Runes mode is enforced. Use `$state`, `$derived`, `$effect`, `$props`.
- Type component props via `$props()` destructuring with a typed annotation, e.g. `let { data }: { data: PageData } = $props();`.
- Prefer `$derived` over `$effect` for computed values; reserve `$effect` for genuine side effects.
- Do not use legacy Svelte 4 syntax (`export let`, `$:` labels, `on:click`). Use `onclick`-style attributes.

## Architecture rules

- **Domain stays pure.** Nothing in `src/lib/domain` imports Svelte, SvelteKit or browser APIs.
- **Data access goes through the repository.** Never import seed data into a page/component; use `speciesRepository`.
- Load data in `+page.ts` `load` functions, not in component `onMount`, so pages stay declarative.

## Components

- One component per file, `PascalCase.svelte`.
- Group components by area under `src/lib/components/<area>/`.
- Keep components focused; extract shared markup into a child component rather than duplicating it.

## Files & naming

- TypeScript modules: `kebab-case.ts` (e.g. `species-repository.ts`).
- Types/interfaces: `PascalCase`. Functions/variables: `camelCase`. Constants that are true constants: `SCREAMING_SNAKE_CASE`.
- Co-locate unit tests as `*.spec.ts` (or `*.svelte.spec.ts` for component tests) next to the code they cover.

## Tests

- Cover domain logic thoroughly — especially the compatibility engine.
- Write e2e tests in `e2e/` (`*.e2e.ts`) for critical user journeys.
- A change to `src/lib/domain` should almost always come with a test.
