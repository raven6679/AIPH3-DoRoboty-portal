# Case Forge demonstration video playback

Created: 2026-11-30

## Intent and scope

Attach the owner's two completed MP4 recordings to the existing prepared Marek and Natalia employer records. Keep task, short result and recording in Answer, without adding tabs, upload or a backend. Preserve all browser-local scenario data and original recording files.

## Source mapping

- `C:\AIPH3-ROOT\AIPH3-video\marek_male.mp4` -> `public/videos/marek-demo-v1.mp4`
- `C:\AIPH3-ROOT\AIPH3-video\natalia_male.mp4` -> `public/videos/natalia-demo-v1.mp4`

The names identify the candidates without ambiguity. Copy, do not move, edit or transcode the originals. Static assets must be included in the Vite build and served from the application origin, not through absolute filesystem paths.

## Acceptance criteria

- Each prepared employer application has its own correctly mapped native video player in Answer, with controls, inline mobile playback and no autoplay.
- Simulation remains explicit. Remove obsolete missing-recording statements from current UI/documentation.
- Missing, unreadable or unsupported media displays a visible error and a direct MP4 link, not a success-shaped empty player.
- Both actual files load and decode, their durations are finite and no more than 30 minutes, playback advances and seeking works.
- Tabs, CV, notes, stages, company boundaries, immutable snapshots and unrelated applications retain existing behavior.
- Desktop/mobile layout has no horizontal page overflow. No cross-origin runtime request, schema migration or scenario reset is introduced.
- Run targeted browser tests and the existing verification gate; distinguish technical playback checks from reviewing the entire recording or validating recruiter usefulness.

## Validation

- Copied the two recordings into `public/videos/` without changing the originals. SHA-256 hashes of each source and copy match. The existing browser scenario was not reset or migrated.
- Five targeted browser journeys passed. `npm run check` then passed formatting, preserved design-system integrity and six renderer tests, lint, types, 31 unit tests, baseline packet, production build and all 37 browser journeys.
- Actual metadata: Marek 174.96 seconds, Natalia 224 seconds; both 640 x 480, with AVC/H.264 video and an `mp4a` audio track. Both are below the 1800-second limit. Local `ffprobe` was unavailable; metadata/playback were verified in Chromium and track types with a read-only MP4 container inspection instead of installing tooling.
- Tests play each real recording muted, verify that time advances, pause, seek to the midpoint and wait for a decoded frame. They also verify native controls, no autoplay, inline playback, correct file mapping, no page overflow at 1280/390/320px and no video in candidate-facing records.
- A simulated missing MP4 produces the visible error and direct-file link; removing the failure and reloading restores playback. Existing CV, keyboard tabs, recruiter notes, decisions, persistence and wrong-company journeys pass.
- Inspected the actual player and lower note/actions area on desktop and at 390px. Both recordings also load in the owner's development page, seek successfully and remain paused with sound unmuted afterward. No candidate stage/note was changed during manual inspection.
- Separate review checked the two identity guards, same-origin/base-aware asset URLs, absence of state/binary changes, explicit media errors and preservation of the original files. The production build retains existing nonblocking Zod annotation and bundle-size warnings.
- No separate synchronized caption files were provided. Burned-in text is visible in the inspected frame, but its coverage/accuracy and the entire spoken content have not been reviewed. The scoped automated scans report no violations; this is not a claim of full media accessibility, listening review or recruiter usefulness. Publication and course submission are still separate steps.
