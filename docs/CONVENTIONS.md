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

## Documentation (TSDoc)

We document code with [**TSDoc**](https://tsdoc.org) — the standard doc-comment
format for TypeScript. Its syntax is enforced by `eslint-plugin-tsdoc` (the
`tsdoc/syntax` rule); keep `pnpm lint` clean.

**What to document**

- Every **exported** function, type, interface, class and non-trivial constant gets a `/** … */` TSDoc comment.
- Non-exported helpers get a comment when their purpose isn't obvious from the name.
- Each Svelte component gets a `<!-- @component … -->` comment describing what it renders (see below).

**How to write it**

- Open with a concise one-sentence summary in the imperative/descriptive mood ("Formats an inclusive range…", "Loads a single species…").
- Use the standard block tags where they apply:
  - `@param name - description` — note the **hyphen** required by TSDoc. Do **not** include the type (it's already in the signature).
  - `@returns description`
  - `@throws description` — for errors a caller should know about.
  - `@typeParam T - description` — for generic type parameters.
  - `@remarks` — for detail beyond the summary (design notes, caveats).
  - `@example` — with a fenced ` ```ts ` code block.
  - `@packageDocumentation` — on a file's top-level "module overview" comment so it isn't attached to the first declaration.
- Cross-reference other symbols with `{@link SymbolName}`.
- Don't restate the type system or narrate the obvious; explain intent, contracts and edge cases.

**Example**

````ts
/**
 * Formats an inclusive numeric range as a display string.
 *
 * @param range - The inclusive range to format.
 * @param unit - Optional unit appended after the value (e.g. `'°C'`).
 * @returns The range rendered as `"min–max unit"`.
 *
 * @example
 * ```ts
 * formatRange({ min: 22, max: 26 }, '°C'); // "22–26 °C"
 * ```
 */
export function formatRange(range: Range, unit = ''): string { … }
````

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
- Document each component with a top-of-file `<!-- @component … -->` comment (Svelte surfaces it in editor tooltips), and use TSDoc on functions and non-trivial state inside `<script>`.

## Files & naming

- TypeScript modules: `kebab-case.ts` (e.g. `species-repository.ts`).
- Types/interfaces: `PascalCase`. Functions/variables: `camelCase`. Constants that are true constants: `SCREAMING_SNAKE_CASE`.
- Co-locate unit tests as `*.spec.ts` (or `*.svelte.spec.ts` for component tests) next to the code they cover.

## Tests

- Cover domain logic thoroughly — especially the compatibility engine.
- Write e2e tests in `e2e/` (`*.e2e.ts`) for critical user journeys.
- A change to `src/lib/domain` should almost always come with a test.
