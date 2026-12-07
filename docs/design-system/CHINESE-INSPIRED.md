# DoRoboty.ai Chinese-inspired visual system

## Status and scope

This is the active visual proposal selected by the project owner. It applies to the public marketplace and the candidate, employer and case-study workspace routes. The local visual study in the AIPH3 Second Brain vault remains the detailed comparison, with variant 03, "Krata okienna, okap i pieczęć", selected. The other variants are historical comparisons.

This proposal is not an official production brand system. Preserve product identity, Polish content, existing routes, data and interactions.

## Palette

| Role          | Value     | Use                                               |
| ------------- | --------- | ------------------------------------------------- |
| Warm paper    | `#F5F0E7` | Page background and subtle watermark ink          |
| Light surface | `#FFFDF8` | Cards, filters, forms and working areas           |
| Ink           | `#271F1E` | Primary text                                      |
| Muted ink     | `#71645E` | Supporting text                                   |
| Red           | `#A90C26` | Primary actions, selected controls and card eaves |
| Dark red      | `#790719` | Secondary red accents and eave depth              |
| Gold          | `#D6AA4B` | Fine highlights and lattice contrast              |
| Pink          | `#E76588` | Optional existing accent only                     |

Map roles through `tokens.css`, `src/app/globals.css` and existing component styles. Do not scatter one-off copies of these values through feature code.

## Typography

- Inria Serif Regular for hero headlines, display section headings, job titles and final call-to-action headings.
- Ubuntu for all other interface text, navigation, facts, filters, tags and controls.
- Noto Serif SC only for the decorative Han watermarks `建`, `构`, `用`, `行`, `领` and `策`.
- Use only these families. Keep font declarations free of alternative family fallbacks.
- The WOFF2 assets are self-hosted under `src/app/fonts/chinese-inspired/`; font loading must not require a runtime network request. Each family license is stored beside the font files.

## Composition

- Keep the Chinese-inspired layer structural and restrained. Use the window lattice only in a broad orientation banner such as the home or listing introduction. Do not use it in filter panels.
- Keep filters on a clean light surface with clear dividers and consistent controls.
- Use light-surface text on red eaves and primary actions, with dark red for hover.
- Give repeated job cards a restrained outline and an asymmetric `3px 24px 3px 24px` silhouette. The dark red eave sits above the offer details and carries the real category label.
- Place one large, category-based Han watermark on the right side of the light card body, from below the eave to the card bottom. Use warm paper against the light surface. Keep it behind content and hide it from assistive technology.
- Use `建` or `构` for Build, `用` or `行` for Apply and `领` or `策` for Lead. Alternate within a category so adjacent repeated cards do not repeat the same mark. These marks are decoration, not job facts or controls. Update the local font subset if a new category glyph is added.
- Keep company, role, terms, tags, salary and actions readable. Missing information remains explicit. Long titles wrap and cards grow naturally.
- Do not add generic dragons, lanterns, seals or decorative Chinese glyphs to unrelated surfaces. Do not repeat a large decorative hero on detail, form or account screens.

## Responsive and interaction rules

Adapt layouts rather than scaling a desktop canvas. At narrow widths, stack card facts and actions as needed while preserving the watermark's full-height placement and usable text/action areas. Do not let decoration create horizontal overflow or obscure focus.

Keep all existing behavior intact, including hash routes, query filters, role selection, local persistence, job publishing, application submission, employer decisions, keyboard navigation, validation and recovery. Use existing React features and Base UI primitives. Do not import the historical kit's standalone demo data or controllers.

Decorative lattice and watermarks must be noninteractive. Watermarks use `aria-hidden="true"` and `pointer-events: none`. Focus, selected, disabled, loading, error, empty and success states remain visible and functional.

## Historical design material

`docs/design-system/agent-kit/` remains immutable for historical comparison only. Its styles, fonts, screenshots and preview are not authority for the active product design. The `design-system:check` command verifies that preserved kit, not this application direction.
