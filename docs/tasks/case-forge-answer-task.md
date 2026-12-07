# Case Forge task and video in the Answer tab

Slug: `case-forge-answer-task`
Created: 2026-11-30

## Goal

Show the synthetic AI Product Manager task and an honest missing-video state inside the existing employer Answer tab. Do not add a tab or a side-by-side candidate comparison.

## Context

The owner selected a prepared demonstration recording, not candidate upload. No recording exists yet. The fictional task comes from the owner's Case Forge brief in the Second Brain project. This change prepares the reading surface only; it does not complete the video experiment or the course submission.

## Plan

- [x] Review relevant code/docs.
- [x] Implement scoped changes.
- [x] Add focused browser checks.
- [x] Run verification and inspect desktop/mobile.

## Acceptance Criteria

- [x] The prepared Marek application shows the original answer, fictional task and missing-video notice in the existing Answer tab.
- [x] There are still exactly two tabs: Answer and CV. Notes, decisions and CV remain usable.
- [x] The task is clearly identified as a new prototype demonstration, not part of the original submitted snapshot.
- [x] Other applications and candidate-facing records remain unchanged; no schema/storage migration is needed.
- [x] No fake play button, empty video player, upload, external request or automatic assessment is introduced.
- [x] The new content remains readable at desktop and narrow widths, with keyboard-operated tabs.
- [x] The existing verification gate passes.

## Files / Areas

- `src/features/prototype/application-record.tsx`
- `src/features/prototype/recruiting-application.tsx`
- `src/features/prototype/application-task-demo.tsx`
- `src/app/records.css`
- `tests/e2e/prototype.spec.ts`
- `FEATURES.md`

## Risks

The recording is missing. This iteration cannot demonstrate playback or establish that a film improves recruiter decisions. Prepared content must not appear as a genuine historical candidate submission.

## Handoff Notes

`npm run check` passed: formatting, design-system integrity and six renderer checks, lint, typecheck, 27 unit tests, baseline packet, production build and all 35 browser journeys. The build retains the existing nonblocking Zod annotation and bundle-size warnings. An initial targeted Playwright invocation used a Windows path as its regex filter and selected no tests; rerunning with title selection passed all five targeted journeys before the full gate.

The new journey covers the original snapshot, both task/video sections in Answer, two tabs only, explicit simulation/missing-video text, no fake controls, keyboard switching and no demonstration in the candidate view. An existing submit-to-employer journey also checks that a newly submitted application does not inherit the demonstration. Existing CV, note, stage, ownership and persistence journeys pass.

Inspected the rendered desktop task and mobile lower section, including the missing-video box and note editor. Layout checks pass at 1280, 390 and 320px with no page overflow. Computed fonts are Inria Serif for the task heading and Ubuntu for body/process headings. A scoped Axe scan of the record reports no violations. These checks do not establish whole-app accessibility or recruiter usefulness.

The development server remains available on port 3001 for the owner's manual browsing. Browser tests used the separate static preview on port 3106 and did not reset the owner's scenario. The recording is still missing.
