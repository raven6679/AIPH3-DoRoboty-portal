# Active design system implementation map

This map describes the active Chinese-inspired system. The Poster People kit and its old audit notes are retained for historical comparison only.

## Owners

| Responsibility                                                 | Owner                                                                  |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Palette, type and shared semantic roles                        | [tokens.css](../../tokens.css)                                         |
| Global font loading and application imports                    | [globals.css](../../src/app/globals.css)                               |
| Shared portal and workspace theme recipes                      | [chinese-inspired.css](../../src/app/chinese-inspired.css)             |
| Marketplace palette, cards, filters and shared component rules | [marketplace-components.css](../../src/app/marketplace-components.css) |
| Marketplace page layout and React adjustments                  | [marketplace.css](../../src/app/marketplace.css)                       |
| Listing composition                                            | [marketplace-listing.css](../../src/app/marketplace-listing.css)       |
| Offer detail composition                                       | [marketplace-offer.css](../../src/app/marketplace-offer.css)           |
| Workspace, forms and responsive shell                          | [workspace.css](../../src/app/workspace.css)                           |
| Shared job card and category watermark selection               | [JobCard](../../src/features/jobs/job-card.tsx)                        |
| Salary facts                                                   | [SalaryFact](../../src/features/jobs/salary-fact.tsx)                  |
| Base UI controls                                               | [src/components/ui](../../src/components/ui/)                          |

## Integration rules

1. Map palette and font roles through shared tokens. Avoid page-specific copies of common colors, typefaces or surface roles.
2. Keep the lattice in broad orientation banners. Do not put it in filter panels, form fields or dense reading surfaces.
3. Keep repeated cards information-first. Their eave carries the real category; their watermark is decorative, right-aligned, behind content and hidden from assistive technology.
4. Use Inria Serif only for display headings and job titles. Use Ubuntu for all other interface text. Use Noto Serif SC only for the current watermark glyph subset. Add matching local licensed assets if new glyphs become necessary.
5. Keep controls, dialogs, loading/error/empty states, focus behavior and responsive geometry wired to existing state and handlers.
6. Preserve product data and behavior. Do not change filters, routes, forms, persistence or application workflows as part of a visual-only task.
7. Review every shared consumer when changing a token or primitive. The visual system applies to public and workspace routes, not only the marketplace listing.

## Historical kit boundary

`agent-kit/` remains byte-identical historical material. The `design-system:check` and `design-system:dev` commands operate on that kit only. They are not visual acceptance checks for the active React application.
