# Down the Rabbit Hole

A personal research journal for questions that start with an everyday observation. An entry might be a short exploration of a single chart or a long investigation with original data and interactive graphics. An unanswered question is a valid ending.

## Current state

The static React site includes Home, a searchable investigation archive, Topics, About and lazy-loaded TSX articles. Four in-progress previews appear during development. The production build includes interactive previews of the Charlotte courts, Big Ten and Roman inscriptions articles. The Labrador Duck entry appears only in development.

## Local development

In Ubuntu under WSL 2 use Git, Node 26.15.1 and npm (tested with 11.21.3). From the project root with nvm installed run

```sh
nvm install
npm ci
npm run dev
```

Open http://localhost:5173/ or the URL printed by Vite. Run `npm run typecheck`, `npm run lint` and `npm run build`. Use `npm run preview` to check the public version in dist/.

The client uses strict TypeScript, React Router and Tailwind CSS. Use Python 3 separately for offline research as needed. Future articles can import reviewed JSON or CSV and add D3 when justified.

## Workflow

1. Read [the repository instructions](AGENTS.md) and [research standards](docs/research-methodology.md). Keep original evidence and processing steps together under `research/`.
2. Follow [the investigation guide](docs/adding-an-investigation.md) to prepare a self-contained article with reviewed data under `src/investigations/`.
3. Review the [architecture](docs/architecture.md) and [design guide](docs/design.md) before changing shared behavior or presentation.
4. Before publication, run type checks, lint, tests and a production build. Preview the output on desktop and mobile under the intended hosting path.

Publication, committing, pushing and deployment each require an explicit request.

## Manual GitHub Pages publication

This repository is public. Keep private material out of Git, including unpublished source files that contain sensitive information. The production build includes Published and Archived entries plus In progress entries explicitly marked `publicPreview: true`.

In repository Settings, open Pages and select GitHub Actions as the source. Under Actions select Publish GitHub Pages and run it from main when ready. Only dist/ is uploaded. Pushes do not trigger deployment.
