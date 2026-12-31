# Adding an investigation

This workflow describes the planned site. The registry, templates and validation commands do not exist yet.

## 1. Start with a question

Choose a stable, unique lowercase slug with hyphens. Use it for both `research/<slug>/` and `src/investigations/<slug>/`. Keep original data, experiments and processing scripts in the first directory. Follow the [research methodology](research-methodology.md) from the first download.

## 2. Prepare the catalog entry

Create `metadata.ts` in the investigation directory. The proposed fields are listed below.

| Field | Convention |
| --- | --- |
| title | Reader-facing title |
| slug | Matches the directory name |
| description | Short summary for listings |
| publicationDate | First publication date, absent until published |
| lastUpdated | Date of the latest substantive revision |
| topics | Broad subject areas |
| tags | More specific terms |
| status | Draft, In progress, Published or Archived |
| coverImage | Optional local image reference with appropriate alt text |
| featured | Boolean, initially false |

Use ISO calendar dates (YYYY-MM-DD). Status describes editorial availability. A published investigation may still leave its central question open.

## 3. Assemble the article

Default-export the article component from `index.tsx`. Start with the observation that prompted the question. Explain what you checked, what you found and what remains uncertain. Keep custom components local. Include only reviewed exports in `data/` and cleared assets in `assets/`. Surface references and methods from `sources.md`.

Discovery should require no homepage, archive or router edits. Check the local preview for the correct title, route and listing behavior.

## 4. Review before release

- Reproduce the data export, verify citations and rights, and compare displayed values against the inputs.
- Check desktop and mobile reading order, keyboard interaction, contrast and text alternatives using the [design guide](design.md).
- Test calculations and interactions. Run type checking, linting, tests and the production build. Inspect output for unpublished material.
- For an authorized release, set the publication date and Published status. Verify the direct link, refresh, archive and any featured placement under the hosting subpath. Follow the [routing proposal](architecture.md).
- Preserve the original publication date and slug on revisions. Update the revision date and explain significant corrections. Only commit, push or deploy when explicitly requested.
