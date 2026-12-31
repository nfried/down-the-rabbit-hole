# Proposed architecture

Build a static React client with Vite, strict TypeScript, React Router, Tailwind CSS and npm. The browser only needs reviewed public material. Python runs offline so readers and static hosts need no research environment.

## Intended layout

```text
research/<slug>/
  raw/             original inputs where retention is permitted
  scripts/         processing and validation
  notes/           sources, methods, limitations and experiments
src/
  app/             router, investigation registry and shared layout
  pages/           home and archive
  components/      shared editorial and visualization components
  investigations/<slug>/
    metadata.ts    small, typed catalog entry
    index.tsx      article entry point
    components/    investigation-specific interactions
    data/          reviewed JSON or CSV
    assets/        cleared images and illustrations
    sources.md     public references and methods
```

Create optional directories only when needed. Keep specialized code local until a second use establishes a shared need.

## From evidence to browser

1. Preserve inputs and document transformations in the research workspace. Export only reviewed fields and rows into the investigation. Never import from the root research tree or copy it into public assets.
2. Use Vite's `import.meta.glob` with literal patterns for two maps. Read metadata eagerly and keep article entry points as lazy import functions. Match by directory and validate the slug, required fields, unique routes and matching files before building.
3. Derive homepage features and the archive from the same registry. Metadata must avoid imports of article components, large datasets or chart libraries. The selected route loads its article through React.lazy with loading and error states.
4. Import small datasets locally. For larger files, load an imported asset URL on demand and handle parsing errors. Render public source notes with the article. Add D3 or another library only for a specific need such as scales or projections.

Proposed visibility rules allow Published entries on the homepage and in the archive. Archived entries retain links and appear in the archive only. Draft and In progress entries stay local. Use a build inclusion list for public modules if unpublished work lives alongside them. Filtering navigation alone can still ship private chunks. Inspect the built files and keep sensitive material out of the repository.

## Routing and hosting

Use logical routes `/`, `/archive` and `/investigations/:slug` with a missing-page view. Keep published slugs stable. Configure Vite's base for the deployment directory and use imported assets or base-aware URLs.

For GitHub Pages without rewrites, prefer hash routing, for example `/down-the-rabbit-hole/#/investigations/example`. The host receives a request for the project root on refresh. Clean URLs would require generated route pages or a host fallback and a matching router basename. Test navigation, reloads and asset requests under a subpath before release.
