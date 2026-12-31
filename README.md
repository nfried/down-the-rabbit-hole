# Down the Rabbit Hole

A personal research journal for questions that start with an everyday observation. An entry might be a short exploration of a single chart or a long investigation with original data and interactive graphics. An unanswered question is a valid ending.

## Current state

This repository contains documentation only. There is no application, package manifest, development server, build, or deployment yet. No setup is needed to read or edit the documents.

## Planned development environment

Work in Ubuntu under WSL 2 with Git, a Node.js LTS release compatible with the selected Vite version, and npm. Use Python 3 in an isolated environment for offline research as needed. Choose and record exact versions when scaffolding.

The planned client uses React, strict TypeScript, React Router and Tailwind CSS. Vite will build a static site. Investigations can use JSON or CSV and add D3.js when the visual task warrants it.

## Intended workflow

1. Read [the repository instructions](AGENTS.md) and [research standards](docs/research-methodology.md). Keep original evidence and processing steps together under `research/`.
2. Follow [the investigation guide](docs/adding-an-investigation.md) to prepare a self-contained article with reviewed data under `src/investigations/`.
3. Review the [architecture](docs/architecture.md) and [design guide](docs/design.md) before changing shared behavior or presentation.
4. Once scripts and a lockfile exist, the proposed commands are `npm ci` and `npm run dev`. Before publication, run type checks, lint, tests and a production build. Preview the output on desktop and mobile under the intended hosting path.

Publication, committing, pushing and deployment each require an explicit request.
