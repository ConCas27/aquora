# CLAUDE.md

Claude-specific instructions for this repository.

## Read this first

**[`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) is the source of truth** for what
this project is, the tech stack, the golden rules, the directory map, the API
seam, testing conventions and the checks to run before finishing a change. Read
it at the start of a session and follow it.

Do not restate or duplicate that content here — if a rule applies to everyone
working in the repo, it belongs in `PROJECT_CONTEXT.md`. This file holds only
rules about how _Claude_ should behave.

## Commits and pull requests

- **No AI attribution.** Never add a `Co-Authored-By: Claude …` trailer, a
  "Generated with Claude Code" footer, or any other trailer, emoji or note
  crediting Claude in commit messages, PR titles or PR bodies. Commits look
  exactly like a human wrote them.
- Follow the Conventional Commits format described in `PROJECT_CONTEXT.md`.
- **Never commit, push, or open a PR unless explicitly asked.** Leave changes in
  the working tree by default.
- When asked to commit, don't sneak in unrelated changes — stage only what the
  requested change touches.

## Working style

- **Match the surrounding code.** Mirror the naming, comment density and idioms
  of the file you're editing rather than importing patterns from elsewhere.
- **Prefer editing over creating.** Don't add new files when an existing one is
  the natural home, and don't create docs, READMEs or summary files unless asked.
- **Stay in scope.** Fix what was asked; if you spot something else worth doing,
  mention it instead of silently doing it.
- **Verify with the real checks.** Before reporting a change as done, run the
  commands under "Before you finish a change" in `PROJECT_CONTEXT.md` and report
  failures honestly instead of asserting success.
- **Answer in the language the user writes in**, but everything written into the
  repo (code, comments, docs, commit messages) stays in **English**.

## Tooling notes

- This repo uses **pnpm**. Never run `npm` or `yarn` commands here.
- Prettier owns formatting — run `pnpm format` instead of hand-aligning code.
- Fix lint errors rather than suppressing them; a narrow `eslint-disable` needs a
  comment explaining why.
