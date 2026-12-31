# Down the Rabbit Hole — repository instructions

## PROJECT PURPOSE

Down the Rabbit Hole is a personal collection of spontaneous
investigations inspired by everyday observations, passing
curiosities and unanswered questions.

Subjects may include history, archaeology, sports, economics,
demographics, science, geography, technology and unrelated
areas of intellectual curiosity.

The website should accommodate both brief explorations and
extensive original research.

## TECHNOLOGY

- React
- TypeScript with strict type checking
- Vite
- React Router
- Tailwind CSS
- npm
- Python for offline research and data processing
- JSON and CSV for static datasets
- D3.js and other visualization libraries when justified

Prefer a static, client-side architecture.

Do not introduce databases, authentication, backend services,
paid APIs or cloud infrastructure without a demonstrated need
and explicit discussion.

Support local development in Ubuntu under WSL 2.

Maintain compatibility with future static hosting, including
GitHub Pages under a repository subpath.

## ARCHITECTURE

Each investigation must be modular and self-contained.

Store published investigations under src/investigations/.

Each investigation should have its own metadata, components,
datasets and source documentation as appropriate.

Maintain a separate root-level research/ directory for raw
data, processing scripts, research notes and experiments.

Keep research artifacts out of the production bundle.

Automatically discover investigation metadata so that adding
a new investigation does not require manually editing the
homepage or archive.

Use reusable components where appropriate without prematurely
abstracting unique investigations.

Support lazy loading of individual investigations.

## DESIGN PHILOSOPHY

The intended aesthetic is a sophisticated personal research
journal influenced by The Pudding, Our World in Data,
Atlas Obscura and traditional editorial design.

Use these initial design tokens:

- Background: #FAF9F6
- Primary text: #242424
- Primary accent: #245442
- Secondary accent: #B85C38

- Heading typography: Source Serif 4
- Body typography: Source Sans 3
- Data typography: IBM Plex Mono

Favor:

- Strong editorial typography
- Generous whitespace
- Readable article widths
- Full-width visualizations when useful
- Subtle vintage scientific illustration influences
- Clear visual hierarchy
- Restrained and purposeful interaction
- Responsive layouts
- Accessible color contrast and keyboard navigation

Avoid:

- Generic SaaS dashboard aesthetics
- Excessive rounded cards
- Decorative gradients
- Unnecessary animations
- Excessive shadows
- Unnecessary icons and emoji
- Artificially inflated UI complexity

## RESEARCH INTEGRITY

This is a research-oriented website.

Never fabricate historical facts, statistics, citations,
datasets or conclusions.

Clearly distinguish between:

- Verified observations
- Derived measurements
- Estimates
- Reconstructions
- Hypotheses
- Speculation

Preserve source provenance and original data whenever possible.

Document methodologies, assumptions and limitations.

Do not present a hypothesis as an established conclusion.

Never claim that a discovery is novel without sufficient
supporting evidence.

Investigations may have inconclusive or negative results.

Preserve uncertainty rather than manufacturing certainty.

Track the origin and usage rights of third-party assets.

Do not silently substitute synthetic data for real data.

## CONTENT MODEL

Each investigation should support metadata including:

- Title
- Slug
- Short description
- Publication date
- Last updated date
- Topics
- Tags
- Status
- Cover image
- Featured status

Supported statuses should include:

- Draft
- In progress
- Published
- Archived

Keep publication status independent of whether a research
question has been conclusively answered.

## DEVELOPMENT PRACTICES

- Prefer simple, maintainable solutions.
- Avoid unnecessary dependencies.
- Preserve existing functionality.
- Keep changes focused on the requested task.
- Test significant changes.
- Run type checking, linting and production builds.
- Verify visual changes in a browser when possible.
- Check desktop and mobile layouts.
- Never commit credentials or secrets.
- Do not commit, push or deploy without being requested.
- Explain meaningful architectural decisions.
