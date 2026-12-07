# Runtime typography

The application self-hosts its active typefaces under `chinese-inspired/`:

- Inria Serif Regular for display headings and job titles.
- Ubuntu Regular, Medium and Bold for interface text.
- A Noto Serif SC subset containing only `建`, `构`, `用`, `行`, `领` and `策` for decorative job-card watermarks.

The subset CSS and font binaries are included locally, so the app makes no runtime font requests to third parties. Each family keeps its corresponding SIL OFL license beside the binaries. The exact font and visual roles are documented in [CHINESE-INSPIRED.md](../../../docs/design-system/CHINESE-INSPIRED.md).

## Retained historical assets

`timeless-sans-variable.woff2`, `timeless-grotesk-web-variable.woff2` and the Geist Serif asset in the historical design kit are not loaded by the application.
