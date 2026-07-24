# Architecture

## Overview

Aquora is a **static single-page application**. It is built with SvelteKit and
`@sveltejs/adapter-static`, produces a folder of static assets, and runs
entirely in the browser (`ssr = false`). There is no server runtime; any host
that can serve static files works.

```
Browser
  └─ SvelteKit SPA (client-rendered)
       ├─ routes/        UI pages
       ├─ lib/components UI building blocks
       ├─ lib/domain     pure business logic (compatibility engine, models)
       └─ lib/data       repository → today: seed data · tomorrow: HTTP API
```

## Layers

The app is organized into layers with a strict dependency direction
(**UI → data → domain**); lower layers never import higher ones.

### Domain (`src/lib/domain`)

Framework-agnostic TypeScript. Defines the `Species` model and the
**compatibility engine** — pure functions that decide whether species can share
a tank and emit machine-readable reason codes. No Svelte, no DOM, no I/O. This
is where the "brain" of the app lives and where testing effort concentrates.

### Data (`src/lib/data`)

Owns _where content comes from_, hidden behind the `SpeciesRepository`
interface. The current implementation (`LocalSpeciesRepository`) returns bundled
seed data. Repository methods are `async` so the source can change without
callers noticing.

### UI (`src/routes`, `src/lib/components`)

SvelteKit pages load data through the repository in their `+page.ts` `load`
functions and render it. Components are grouped by area under
`src/lib/components`. All user-facing text goes through i18n.

## Rendering & routing

- **SPA mode.** `src/routes/+layout.ts` sets `ssr = false` and `prerender = false`. The static adapter emits an `index.html` fallback (configured in `vite.config.ts`) that boots the client app for any route.
- **No `svelte.config.js`.** This toolchain configures the Svelte compiler and the adapter directly through the `sveltekit()` Vite plugin in `vite.config.ts`.
- **File-based routing.** Routes are directories under `src/routes` (`/`, `/species`, `/species/[slug]`, `/compatibility`).

## The path to an API

Adding the dedicated content API is intentionally a small, localized change:

1. Implement `HttpSpeciesRepository implements SpeciesRepository` in `src/lib/data`, reading its base URL from `PUBLIC_API_BASE_URL` (`$env/static/public`).
2. Swap the exported `speciesRepository` instance in `species-repository.ts`.
3. Delete the seed data once the API is authoritative.

Because pages depend only on the interface, no UI code should need to change.
Client-side data fetching (loading states, caching) can be layered in at the
repository boundary.

## Styling

Tailwind CSS v4 with a CSS-first setup. The single stylesheet entry is
`src/routes/layout.css`, which `@import`s Tailwind and enables the typography and
forms plugins. There is no `tailwind.config.js`; theme customization is done in
CSS via `@theme`.

### Semantic color tokens

Colors are centralized as **semantic tokens** in `layout.css` — the single
source of truth for the palette. Components never use literal color scales
(`bg-slate-900`, `text-teal-600`, `dark:*`); they use role-based utilities like
`bg-surface`, `text-content`, `border-border` and `text-primary`.

The tokens are defined in two layers:

1. **Raw values** — `:root` and `.dark` blocks assign each role a value per
   scheme (referencing Tailwind's built-in palette variables, e.g.
   `--c-surface: var(--color-slate-900)` in `.dark`). This is the _only_ place
   colors are chosen; edit here to retint a role or reskin the whole app.
2. **Utility mapping** — an `@theme inline` block exposes each role as Tailwind
   utilities. `inline` makes the generated utility reference the variable
   directly, so the per-scheme overrides in layer 1 propagate automatically.

Because a token resolves to the right value for the active scheme, one class
(`bg-surface`) replaces the old `bg-white dark:bg-slate-900` pair. Adding a color
role is a `layout.css`-only change.

### Responsive breakpoints

The viewport scale is centralized the same way colors are: an `@theme` block in
`layout.css` declares each breakpoint as a `--breakpoint-*` token, making it the
single source of truth. The values are Tailwind's standard scale
(`sm`/`md`/`lg`/`xl`/`2xl`) plus a custom `xs` (30rem / 480px) for small phones,
so the familiar prefixes keep their meaning. The app is built mobile-first and
its content is capped at `max-w-5xl` (64rem), so `xl`/`2xl` seldom affect layout.

### Light / dark theme

The color scheme is centralized in `src/lib/theme/theme.svelte.ts`, which
exports the reactive `theme` singleton (a rune-backed `ThemeController`). It owns
the single source of truth for the palette:

- **Three modes** — `light`, `dark` and `system` (the default). `system` follows
  the OS preference, tracked live via `matchMedia`.
- **Persistence** — the chosen mode is saved to `localStorage`
  (`aquora.theme`) and restored on the next visit.
- **Application** — `theme.apply()` toggles the `dark` class (and a `data-theme`
  attribute) on `<html>`. `layout.css` rewires Tailwind's `dark:` variant to that
  class with `@custom-variant dark`, so every existing `dark:` utility responds
  to the switch instead of the OS-only default. The root layout calls
  `theme.init()` once and re-applies the palette from an `$effect`.
- **No flash** — a tiny inline script in `src/app.html` applies the stored theme
  before first paint. It duplicates the storage key and resolution rules by
  necessity (it cannot import the module); keep the two in sync.

The UI control is `ThemeSwitcher.svelte` in the header, next to the language
switcher. Theming is a UI concern, so this code lives outside `src/lib/domain`,
which stays framework- and DOM-agnostic.
