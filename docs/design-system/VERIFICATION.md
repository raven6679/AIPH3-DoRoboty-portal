# Active design system acceptance checklist

Use this checklist for changes to the active Chinese-inspired system. It does not claim that a screen has passed before actual inspection.

## Visual review

- Inspect the home page and lower sections, listing, repeated cards, offer detail and affected workspace routes.
- Review at 1280px desktop and 390px mobile. Check 320px and relevant 1100px, 850px, 700px and 600px breakpoints when layout changes.
- Confirm warm paper, light surfaces, ink, red and gold remain consistent. Pink stays optional and secondary.
- Confirm Inria Serif renders on display headings and job titles; Ubuntu renders on all other interface text; Noto Serif SC renders only the watermark glyphs. No other font family or fallback is declared.
- Confirm font requests resolve to the local app origin. No external font request is made at runtime.
- Confirm the window lattice is confined to a broad orientation banner. Filter panels stay clean and light.
- Review at least two adjacent job cards. Eaves show the real category. Watermarks use different category glyphs, begin below the eave, fill the right side down to the card bottom, and remain behind content.
- Check long Polish titles, multiple facts and tags, missing salary, company identity and visible actions. No facts may be clipped, obscured or made harder to read by decoration.
- Check no clipping, overlap, horizontal page overflow, broken links or duplicate IDs.

## Interaction and behavior review

| Trigger                                      | Required result                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Query/location submit, facet/category change | URL and displayed results agree; existing submit/apply model remains unchanged.            |
| Reset, back and forward                      | Query, location, filters and results return to the matching state.                         |
| Keyboard chip removal                        | Focus moves to the next surviving chip, previous chip or results heading.                  |
| Save/unsave                                  | Stable accessible name, correct `aria-pressed`, visible state and retained focus.          |
| Mobile filters open, scroll and close        | Named modal, contained focus, independent scroll, reachable actions and focus restoration. |
| Role selection and workspace navigation      | Candidate, employer and operator boundaries remain as before.                              |
| Profile/CV/application/employer workflow     | Existing validation, snapshots, drafts, submission, decisions and recovery remain intact.  |
| Loading, error, empty and success states     | Clear visual feedback and keyboard behavior remain available.                              |

Decorative marks remain `aria-hidden="true"` and do not intercept pointer or keyboard input. Focus indicators stay visible. Reduced-motion preferences remain respected.

## Code and evidence

Run the narrowest checks that cover the change, then run `npm run check` for a broad application gate when practical. The check script also verifies the preserved historical design kit; that result is not visual acceptance.

Inspect the browser at desktop and mobile widths, including a repeated card and lower content. Report what actually ran and what was visually verified. A static image, successful build or historical kit check alone does not establish accessibility or production behavior.
