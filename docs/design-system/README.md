# Design system integration

The active visual direction for the application is the project owner's Chinese-inspired proposal. Its selected direction is variant 03, "Krata okienna, okap i pieczęć". The preserved Poster People kit under `agent-kit/` is historical reference only. Keep that kit immutable, but do not use it as visual authority for product screens.

## Read in this order

1. [Active visual system](CHINESE-INSPIRED.md): palette, type roles, lattice, cards and watermarks.
2. [Implementation map](IMPLEMENTATION.md): token, stylesheet and component ownership.
3. [Acceptance checklist](VERIFICATION.md): visual, responsive, content and interaction checks.
4. [Project instructions](../../AGENTS.md), [brief](../../BRIEF.md) and relevant [product behavior entries](../../FEATURES.md): preserve scope and behavior.

## Application boundaries

- The direction applies across public marketplace and candidate, employer and case-study workspace routes.
- Keep React, TypeScript, Vite, React Router hash routes, Base UI `render`, Zod validation and existing local data operations.
- Preserve current content, stable IDs, query parameters, role checks, localStorage, profile and CV handling, drafts, saved jobs, applications, decisions and recovery flows.
- Reuse existing primitives and components. Do not mount the historical kit's controllers, fixtures, string renderers or global resets in product code.
- A visual change does not establish a behavior change. Update FEATURES.md only when observable product behavior changes.

## Local assets and checks

Inria Serif and Ubuntu subsets, plus a small Noto Serif SC watermark subset, are self-hosted under `src/app/fonts/chinese-inspired/`. Their licenses stay beside the font files. The app must not request fonts from a third-party host at runtime.

The `design-system:check` and `design-system:dev` scripts still validate and preview the preserved historical kit. They do not verify the active product system or the React application. Use `npm run build`, targeted tests and browser inspection for application changes. `npm run dev` starts the app at http://127.0.0.1:3001/.
