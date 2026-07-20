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
forms plugins. There is no `tailwind.config.js`; theme customization, when
needed, is done in CSS via `@theme`.
