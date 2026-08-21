# Aquora

> The freshwater aquarium encyclopedia — look up species and check whether they can live together.

Aquora is a static, client-rendered single-page application (SPA) that serves as
an encyclopedia for freshwater aquatic life (fish, plants and invertebrates). It
lets you browse species, read their care requirements, and check the
**compatibility** of a mix of species before combining them in a tank.

Today all content is bundled as static seed data. The app is designed so that a
dedicated content **API** can be added later without touching the UI — see
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Tech stack

| Concern          | Choice                                                                  |
| ---------------- | ----------------------------------------------------------------------- |
| Framework        | [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, runes)              |
| Rendering        | Static SPA via `@sveltejs/adapter-static` (`ssr = false`)               |
| Language         | TypeScript                                                              |
| Styling          | [Tailwind CSS](https://tailwindcss.com) v4 (+ typography, forms)        |
| i18n             | [`svelte-i18n`](https://github.com/kaisermann/svelte-i18n) (`en`, `es`) |
| Package manager  | [pnpm](https://pnpm.io)                                                 |
| Unit / component | [Vitest](https://vitest.dev)                                            |
| End-to-end       | [Playwright](https://playwright.dev)                                    |
| Lint / format    | ESLint + Prettier                                                       |
| Code docs        | [TSDoc](https://tsdoc.org) (enforced via `eslint-plugin-tsdoc`)         |

## Prerequisites

- **Node.js 22+**
- **pnpm** — enable it with `corepack enable pnpm` (bundled with Node).

## Getting started

```sh
pnpm install          # install dependencies
pnpm dev              # start the dev server (http://localhost:5173)
pnpm dev --open       # …and open it in a browser
```

## Common scripts

| Command                | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `pnpm dev`             | Start the development server with HMR.           |
| `pnpm build`           | Produce the static production build in `build/`. |
| `pnpm preview`         | Serve the production build locally.              |
| `pnpm check`           | Type-check with `svelte-check`.                  |
| `pnpm lint`            | Check formatting (Prettier) and lint (ESLint).   |
| `pnpm format`          | Auto-format the codebase with Prettier.          |
| `pnpm test`            | Run unit tests, then e2e tests.                  |
| `pnpm test:unit`       | Run Vitest (unit + component).                   |
| `pnpm test:e2e`        | Run Playwright end-to-end tests (headless).      |
| `pnpm test:e2e:headed` | Run e2e tests in a visible browser window.       |
| `pnpm test:e2e:ui`     | Open the Playwright UI (watch, time-travel).     |

## Project structure

```
src/
  lib/
    components/   # Reusable Svelte components (grouped by area, e.g. layout/)
    data/         # Static seed data + the repository seam for the future API
    domain/       # Framework-agnostic domain model & business logic
      species/       # - the Species data model
      compatibility/ # - the compatibility rule engine (pure, unit-tested)
    i18n/         # svelte-i18n setup and locale message files
    theme/        # Centralized light/dark theme controller
    utils/        # Small shared helpers
    index.ts      # Public `$lib` barrel — import shared code from '$lib'
  routes/         # SvelteKit file-based routes (pages & their load functions)
e2e/              # Playwright end-to-end tests
docs/             # Architecture, conventions and contributor docs
```

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how the app is put together and the path to the API.
- [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) — coding conventions to follow.
- [`docs/I18N.md`](docs/I18N.md) — how internationalization works and how to add a language.
- [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) — workflow, commits and reviews.
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) — the condensed source of truth on the project, stack and ground rules (shared by humans and AI assistants).
- [`CLAUDE.md`](CLAUDE.md) — Claude-specific instructions, on top of `PROJECT_CONTEXT.md`.

## Language policy

All **code, comments, documentation and commit messages are written in English**,
regardless of the language contributors speak day to day. User-facing copy is
translated via i18n.

## License

To be determined.
