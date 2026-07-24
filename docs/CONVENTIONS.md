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

## Styling (Tailwind + semantic tokens)

- **Use semantic color tokens, never literal color scales.** Style with `bg-surface`, `text-content`, `border-border`, `text-primary`, etc. — do **not** use `bg-slate-900`, `text-teal-600` or `dark:*` color variants in components. The tokens are theme-aware, so a single class works in both light and dark mode.
- The tokens are defined once in [`src/routes/layout.css`](../src/routes/layout.css) (raw values under `:root` / `.dark`, exposed as utilities via `@theme inline`). To change a color everywhere, or to reskin the app, edit that file — components never change.
- Need a color role that doesn't exist yet? Add a token in `layout.css` (both `:root` and `.dark`, plus the `@theme inline` mapping) rather than reaching for a literal scale in a component.
- The token roles: neutrals (`page`, `surface`, `surface-muted`, `input`, `content`, `content-secondary`, `content-muted`, `border`, `border-input`), brand (`primary`, `primary-solid`, `primary-solid-hover`, `on-primary`) and soft badges (`primary-soft`, `success-soft`, `warning-soft`, `danger-soft`, each with a matching `*-fg` foreground).
- Light/dark is toggled by the `theme` controller (`src/lib/theme/theme.svelte.ts`), which sets a `.dark` class on `<html>`; `layout.css` wires Tailwind's `dark:` variant to that class.

### Responsive design

- **Design mobile-first.** Write the base (unprefixed) styles for the smallest screen, then layer wider layouts on with breakpoint prefixes (`xs:`, `sm:`, `md:`, …). Each prefix is a `min-width`, so it applies at that width **and up** — never assume a utility only affects one band.
- **Breakpoints are centralized tokens.** They're declared once in [`src/routes/layout.css`](../src/routes/layout.css) under `@theme` as `--breakpoint-*`, the single source of truth (same spirit as the color tokens). The scale is Tailwind's standard `sm`/`md`/`lg`/`xl`/`2xl` (so those prefixes keep their usual meaning) plus a custom **`xs` (30rem / 480px)** for small phones. Change or add a breakpoint there, not inline.
- Page content is capped at `max-w-5xl` (64rem), so `xl`/`2xl` rarely change layout; the useful range in practice is `xs`–`lg`.
- **Every new component and page must be checked at narrow widths.** The header, for example, stacks vertically below `sm` and its nav wraps, so five controls never overflow a phone screen.

## Architecture rules

- **Domain stays pure.** Nothing in `src/lib/domain` imports Svelte, SvelteKit or browser APIs.
- **Data access goes through the repository.** Never import seed data into a page/component; use `speciesRepository`.
- Load data in `+page.ts` `load` functions, not in component `onMount`, so pages stay declarative.

## Components

- One component per file, `PascalCase.svelte`.
- Group components by area under `src/lib/components/<area>/`.
- Keep components focused; extract shared markup into a child component rather than duplicating it.
- Document each component with a top-of-file `<!-- @component … -->` comment (Svelte surfaces it in editor tooltips), and use TSDoc on functions and non-trivial state inside `<script>`.
- Re-export every component as `export { default as Name } from './components/<area>/Name.svelte';` from the `$lib` barrel (`src/lib/index.ts`), so pages import it as `import { Header } from '$lib'` instead of a deep path. Exception: a component importing a sibling from the same `<area>/` folder (e.g. `Header.svelte` importing `LanguageSwitcher.svelte`) keeps the relative import, to avoid a circular import through the barrel.

### Generic components (`components/common/`)

Generic, reusable UI primitives with no domain knowledge — buttons, inputs,
dropdowns, links, etc. — live in `src/lib/components/common/` (e.g.
`PrimaryButton.svelte`, `SecondaryButton.svelte`). Area-specific components
(`Header.svelte`, …) stay in their own `components/<area>/` folder instead.

Every component in `common/` follows the same prop shape:

- It extends the native element's attributes type (e.g. `HTMLButtonAttributes` /
  `HTMLAnchorAttributes` from `svelte/elements`, `Omit`-ing `class`) and forwards
  anything not explicitly destructured via `{...rest}`, so consumers can pass
  `onclick`, `disabled`, `aria-*`, etc. as if they were using the plain HTML
  element.
- It accepts a `classNames?: string` prop, appended after the component's
  default classes, so a consumer can extend or override the default styling
  instead of the standard `class` attribute (kept out of the props type to
  avoid the two being confused). Because Tailwind utilities share specificity,
  this only reliably overrides defaults touching different properties than
  `classNames` — see the `@remarks` on `PrimaryButton`'s `classNames` prop.
- Content is passed as a `children: Snippet` prop and rendered with
  `{@render children()}`.
- Where a component can render as more than one element — `PrimaryButton` and
  `SecondaryButton` render an `<a>` when given `type="link"` (plus `href`), or
  a `<button>` for the default `type="button"` — `type` is the discriminant
  that picks the element, not the native `<button type>` attribute (the
  rendered `<button>` always keeps its native type as `"button"`).

## File & folder naming

Filenames are standardized and **enforced by `eslint-plugin-check-file`** (see
`eslint.config.js`), so `pnpm lint` fails on violations. The convention:

| Kind                    | Convention                                 | Example                                     |
| ----------------------- | ------------------------------------------ | ------------------------------------------- |
| Svelte components       | `PascalCase.svelte`                        | `LanguageSwitcher.svelte`                   |
| TypeScript / JS modules | `kebab-case.ts`                            | `species-repository.ts`, `format.ts`        |
| Folders                 | `kebab-case`                               | `components/layout`, `domain/compatibility` |
| Locale messages         | ISO code                                   | `en.json`, `es.json`                        |
| Unit tests              | `<name>.spec.ts` / `<name>.svelte.spec.ts` | `engine.spec.ts`                            |
| End-to-end tests        | `<name>.e2e.ts`                            | `home.e2e.ts`                               |

Principles:

- **Lean on the folder for context.** Prefer a short, generic name when the directory already says what the file is: `domain/compatibility/engine.ts`, not `compatibility-engine.ts`. Barrels are `index.ts`.
- **Role suffixes are dotted and reserved for cross-cutting kinds** only: `.seed.ts` (seed data), `.spec.ts` / `.e2e.ts` (tests). The base name still must be kebab-case (`species.seed.ts`). Don't invent a suffix where a folder would do.
- **Framework- and tool-owned files keep their required names** and are exempt from the rule: SvelteKit routes (`+page.svelte`, `+layout.ts`, `+server.ts`, `[slug]/`), root configs (`vite.config.ts`, `eslint.config.js`, …) and `src/app.html` / `src/app.d.ts`.

Identifier casing (distinct from filenames): types/interfaces `PascalCase`,
functions/variables `camelCase`, true constants `SCREAMING_SNAKE_CASE`.

## Tests

- Cover domain logic thoroughly — especially the compatibility engine.
- Write e2e tests in `e2e/` (`*.e2e.ts`) for critical user journeys.
- A change to `src/lib/domain` should almost always come with a test.
