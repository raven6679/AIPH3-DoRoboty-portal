# Working on DoRoboty.ai Case

This is an AIPH3 teaching prototype, separate from the public production portal.
Read BRIEF.md, docs/case/CASE_PROTOCOL.md, TODO.md and relevant FEATURES.md entries before product work.

## Start and boundaries

- Participant setup: Node.js 24, npm ci, npm run dev (http://127.0.0.1:3001).
- Role selection is a simulation, not security.
- Share plain Zod schemas between forms and domain operations.
- Preserve human editing and approval. Use synthetic data only.
- Keep historical case evidence separate from prototype state. Include only baseline in participant packages; source history and instructor materials must not be distributed.

## Workflow

1. Record intent and acceptance criteria in docs/tasks/ for changes larger than one line.
2. Do not let multiple agents write in one worktree.
3. Implement and run ./scripts/verify before claiming completion; explain actual failures.
4. Perform a separate review pass before merging. Record durable lessons when useful.

## Product behavior register

FEATURES.md describes current behavior, not a roadmap. Update it in the same change/commit for added, changed, removed or simulated flows. Preserve stable IDs, route/role/data boundaries and source/test references. Do not equate source coverage with an executed test or deployment. For changes without behavioral impact, record that the register was reviewed and did not need updating.

## Active design system

For every new or changed screen, use the active [Chinese-inspired design system](docs/design-system/CHINESE-INSPIRED.md), its [integration guide](docs/design-system/README.md), [implementation map](docs/design-system/IMPLEMENTATION.md) and [acceptance checklist](docs/design-system/VERIFICATION.md). [GUI.md](GUI.md) is the short entry point. Use variant 03, "Krata okienna, okap i pieczęć", from the local visual study. The preserved Poster People kit is historical reference only.

Use Inria Serif for display headings and job titles, Ubuntu for all other interface text, and the local Noto Serif SC subset only for decorative Han watermarks. Map the warm paper, light surface, ink, red and gold roles through host tokens. Keep lattice in broad orientation banners, never filters. Repeated job cards use an eave and a single category-based watermark in the light body.

Apply the system to existing React features, Base UI `render` components and host tokens. Preserve hash routing, domain data and persistent local flows. Keep the historical `docs/design-system/agent-kit` immutable. Validate actual application screens at desktop/mobile widths and with keyboard/state checks. The historical kit integrity check does not verify the running application.

## Standards

- Code, comments and authored engineering documentation are English; end-user UI and canonical AIPH source wording are Polish.
- Use npm, Node.js 24 and package-lock.json. No second package manager.
- Features belong in src/features; src/components/ui contains shared Base UI primitives.
- For UI changes follow GUI.md and docs/design-system/CHINESE-INSPIRED.md; use the active system with existing Base UI components and render composition API.
- Use React Router hash routes.
- Never log private free text or introduce secrets into the frontend.

## Validation

- npm run check verifies formatting, lint, types, unit tests, static build and browser journeys. ./scripts/verify runs the same gate.
- npm run dev never installs browser binaries or system tools. Browser tests require a provisioned Playwright Chromium; if missing, report it. Do not install OS dependencies automatically.
- Check mobile/desktop, keyboard access, error states and data recovery.
- Report what actually ran. Local checks do not prove CI, publishing or human approval.
