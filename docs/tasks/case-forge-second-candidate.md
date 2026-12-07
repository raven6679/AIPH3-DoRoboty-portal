# Second Case Forge candidate

Created: 2026-11-30

## Intent

Prepare a second fictional application to the same BrightLabs AI Product Manager offer, with its own CV, written result and a separate video screenplay in the owner's Second Brain project. Preserve the existing Marek application and all browser-local work. No recording is available yet.

## Approach

Use an explicit, additive Case Forge scenario action on the employer candidate list. It adds only the new persona/application to the existing valid state, without resetting or silently migrating stored/imported scenarios. Run that action in the owner's shared portal after verification. Reuse the current CV text fallback, Answer/CV tabs and task/missing-video component.

## Acceptance criteria

- The BrightLabs recruiter can add Natalia Wójcik, a clearly fictional candidate, to the existing AI Product Manager job.
- Existing applications, CV snapshots, histories, profiles, drafts and saved jobs are untouched. Reload/import/export retain the new application.
- Duplicate additions, occupied identifiers, missing jobs and other roles/companies fail explicitly without partial mutation.
- The two candidate records use the same task and distinct written results, without a side-by-side view or new tab.
- Natalia's CV is readable in the existing CV tab. No unrelated prepared PDF is substituted.
- The second screenplay has a different defensible approach to the same data, not an intentionally incompetent candidate. Both scripts are fictional proposals, not evidence or a scoring key.
- No screenplay reveals the intended test observations inside the recruiter UI. No upload, video playback, AI scoring or generated film is claimed.
- Targeted tests, the existing verification gate and desktop/mobile inspection pass.

## Validation

- `npm run check` passed: formatting, preserved design-system integrity and six renderer tests, lint, types, 31 unit tests, baseline packet, production build and all 36 browser journeys.
- Targeted model/storage tests passed (17 tests). Four targeted browser journeys passed. The first targeted browser invocation exposed a missing JSON import attribute in the new test; this was fixed before the successful targeted/full runs.
- The new model cases exercise additive preservation, duplicate/collision failures, role/company checks and an unavailable offer. The storage case verifies reload and export/import of the complete enriched scenario.
- The browser journey exercises keyboard installation and status focus, both candidate links, persistence, the same target job, original snapshots, distinct answer, text CV without a borrowed PDF, Answer/CV keyboard switching, no overflow at 1280/390/320px, candidate-facing rendering and wrong-company denial. Its scoped record Axe scan reports no violations.
- Added the demonstration through the normal UI in the owner's shared browser on port 3001. Reload confirms two applications. A before/after comparison confirms all previous applications, profiles, jobs, companies, saved jobs, drafts and the active recruiter were preserved.
- Visually inspected the desktop list with both applications, Natalia's mobile CV and lower Answer/video-notice/note area. Computed task fonts remain Inria Serif/Ubuntu. The inspected mobile detail has no duplicate IDs or horizontal page overflow.
- Separate review checked the state boundary, clone-before-mutation behavior, fixture identity guards, unchanged submitted snapshots, candidate task omission and use of the existing CV fallback. No unresolved issue was found within this scope.
- The build retains the existing nonblocking Zod annotation and bundle-size warnings. No film exists, so playback, recruiter behavior and usefulness have not been verified. This is not course completion or hypothesis confirmation.
