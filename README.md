# DoRoboty.ai - AIPH3 prototype

A frontend-only job marketplace for participants to extend and test. Built with React, TypeScript and Vite, using Base UI components. Its active visual direction is the restrained Chinese-inspired system documented in [CHINESE-INSPIRED.md](docs/design-system/CHINESE-INSPIRED.md).

## Design system

Before UI work, read the [active design system](docs/design-system/CHINESE-INSPIRED.md), [integration guide](docs/design-system/README.md), [implementation map](docs/design-system/IMPLEMENTATION.md) and [verification checklist](docs/design-system/VERIFICATION.md). The design uses local Inria Serif, Ubuntu and a small Noto Serif SC watermark subset. It makes no external font requests at runtime.

```sh
npm run design-system:check
npm run design-system:dev
```

These commands verify and preview the preserved Poster People kit as a historical comparison only. It is not the active product design system. No kit installation is needed. The main app uses port 3001 as below.

Apply the active system across public and workspace routes with existing React/Base UI components and host tokens. Preserve application behavior, hash routing and product data. Do not mount the historical kit's standalone demo fixtures or controllers. Passing its integrity check does not verify the running application.

## Run

Requirements: **Node.js 24 and npm**.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3001. No environment file, account, database or additional service is required. Package installation requires access to the npm registry.

Select Anna or Marek as a candidate, Karolina or Tomasz as an employer, or the instructor. Publish a job, apply, switch person and record the employer decision. Changes survive reload in this browser; settings provide export, import and reset. AI and scores simulate prepared scenarios. Use example CVs only.

## Build and verify

```sh
npm run build
npm run preview
./scripts/verify
```

The static output is dist/. Browser checks require an already provisioned Playwright Chromium; starting the app never installs it. See [participant guide](docs/PARTICIPANT_GUIDE.md), [architecture](docs/architecture.md), [current features](FEATURES.md) and [case protocol](docs/case/CASE_PROTOCOL.md).

To distribute a baseline participant package, run npm run package:participant -- /absolute/output/directory. This excludes Git history and instructor source material. Never distribute this repository’s history as a stage-safe packet.
