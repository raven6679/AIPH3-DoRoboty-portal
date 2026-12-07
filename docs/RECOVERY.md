# Demo recovery guide

This guide covers the synthetic demo. It does not confirm that a hosted deployment, monitoring or backup exists.

## Before the session

- Robert will respond to a failure. Trainers know they can report a problem by private message on the course platform. Remind them when sharing the link and ask them not to include sensitive information.
- Trainers will evaluate the prototype rather than edit it. Robert does not need to transfer his previous local changes.
- The expected audience is at most 20 viewers per month, using the free Vercel plan. If a limit is exceeded, suspend the demo and notify trainers; do not upgrade to a paid plan without Robert's decision.
- Check the actual demo URL, both candidate records and both video recordings after deployment. Natalia is included in the initial scenario; incompatible older saves show a notice rather than overwriting existing records.
- Keep an exported scenario in a suitable agreed location if the edits need to survive a browser failure. An export includes all personas, applications and notes; use synthetic data only.
- Record the verified working release and a rollback method after the hosting configuration is known.

## If something fails

1. Contact Robert by private message on the course platform. Note the time, demo URL, visible error and affected journey without collecting private text.
2. If a tab reports a conflicting edit, export its unsaved changes in Settings before reloading. The export contains the older scenario and is not merged with the other tab's changes. Compare them before deciding how to recover.
3. If browser storage is unavailable or full, export from Settings before closing the tab. Check browser permissions and available space; do not assume the edit was saved.
4. If the scenario cannot be read, use the button to download the original save before importing a validated copy or explicitly resetting. Import and reset replace the entire local scenario.
5. If the hosted app is unavailable, check the provider status and available deployment logs. Fix application defects locally, verify the fix, and update GitHub and Vercel only with the necessary approval. If the first release fails, disable the public demo and notify trainers. For a later failed release, restore the previous verified deployment when access and the procedure have been confirmed. A code rollback does not restore browser-local data.
6. After recovery, check the demo URL, both candidates and both videos, and verify any scenario that was restored. Record the outcome and unresolved issues.

The hosting account, access, exact disable and rollback steps remain unverified. No fallback presentation or recovery time has been agreed. The time needed to fix a problem depends on its cause.
