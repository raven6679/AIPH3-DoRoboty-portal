# GUI - DoRoboty.ai

The active visual direction is the restrained Chinese-inspired system in [CHINESE-INSPIRED.md](docs/design-system/CHINESE-INSPIRED.md). Use its selected variant 03, "Krata okienna, okap i pieczęć", for new and existing portal surfaces.

## Read before UI work

1. [Active design system](docs/design-system/CHINESE-INSPIRED.md): palette, typography, lattice, cards and watermark rules.
2. [Project integration guide](docs/design-system/README.md): route scope, React/Base UI boundaries and preserved behavior.
3. [Implementation map](docs/design-system/IMPLEMENTATION.md): tokens, stylesheets and shared component owners.
4. [Verification checklist](docs/design-system/VERIFICATION.md): responsive, visual, keyboard and content checks.

The local Inria Serif, Ubuntu and Noto Serif SC watermark subset are self-hosted. Do not introduce other font families or runtime font requests.

The immutable Poster People kit under `docs/design-system/agent-kit` is preserved only as historical material. Its preview and integrity checks do not define or verify the active product UI.

Preserve React/TypeScript/Vite, hash routes, Base UI `render`, Zod, local state, and candidate/employer workflows. Do not import the historical kit's standalone controllers or fixture data into product code. Update FEATURES.md only when product behavior changes.
