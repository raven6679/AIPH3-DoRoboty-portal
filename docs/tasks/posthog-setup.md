# PostHog client analytics

## Intent

Complete the optional PostHog integration in the browser-only prototype. Preserve its local-first scenario data and simulated personas, and make the analytics disclosure accurate.

## Acceptance criteria

- Reuse the existing PostHog SDK dependencies, EU host configuration and optional `VITE_PUBLIC_POSTHOG_PROJECT_TOKEN` initialization.
- Capture only successful job save/unsave, application draft/submission and employer stage-change actions.
- Do not identify simulated personas or send application answers, CVs, notes, names or persona IDs in custom event properties.
- Disclose the configured browser analytics and custom-event boundaries on the privacy page and in `FEATURES.md`.
- Create a dashboard in the confirmed PostHog project, with insights matching the implemented event names.
- Run the repository verification gate and review the complete diff; report any environment-blocked checks.

## Status

Completed for PostHog project `387999`. The existing browser SDK, EU host configuration and local environment values were reused; credentials were not copied into source or the report. Five custom events capture only successful local operations, with job IDs or controlled stage values. Simulated personas are not identified, and application answers, CVs, notes and names are not included in custom event properties.

The PostHog dashboard and four insight definitions are created. No custom events appear in the project's current event schema, so event delivery is not yet verified. AI observability and server logs were not added because this browser-only prototype has no live AI provider calls or backend logger.

## Verification

- `npm ci`: passed; 425 packages installed and npm reported zero vulnerabilities.
- `npm run dev`: passed at `http://127.0.0.1:3001`; the privacy page rendered at desktop and mobile widths. At 375 CSS pixels there was no horizontal overflow, and Tab focused the skip-to-content link.
- Targeted Prettier, design-system check, lint, typecheck, unit tests (36), packet verification (120 journeys), production build and Playwright E2E (42 tests with 2 workers): passed. The build reported existing Zod annotation and large-chunk warnings.
- `git diff --check`: passed.
- `npm run check`: stopped at the repository-wide Prettier check because nine supplied wizard reference files under `.posthog/wizard-spellbook-txXfX4/skills/integration-react-react-router-6/references/` are not formatted. Task-owned files pass targeted formatting; those reference files were left unchanged.
- The direct Bash wrapper could not be launched through the Windows WSL shim because it stripped the Windows path separators. The documented `npm run check` gate was run instead, with its remaining checks run individually.

Playwright builds into `node_modules/.cache/playwright-dist` with the PostHog project token unset, keeping browser journeys isolated from analytics traffic.
