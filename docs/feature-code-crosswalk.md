# Feature code crosswalk

The generated CEC-to-SCDOT cross-reference at `/reference/feature-indexes/crosswalk/` is available on the built manual. It reads the canonical Markdown feature collection and the baseline and SCDOT YAML mappings. This repository document describes how to maintain that crosswalk.

## Record a physical feature

Create a flat Markdown file in `src/content/features/` named for the physical feature, with a stable kebab-case identifier. Retain its filename when source codes change. Set its title, category, geometry, physical description, review status and sources in frontmatter. Put measurement locations, collection procedure, shared attributes and quality checks in the Markdown body under descriptive headings. Keep optional sections limited to supported information. For each illustrated measurement location, record the local image reference, descriptive alt text, caption and source, and add its provenance record to the [asset register](asset-register.md).

Use source objects with `document`, `section` and one-based physical `pdfPages`. Add `printedPages` where available. Use `cec` or `scdot` for the document identifier. Use `REV-…` issue references and notes for unresolved requirements. The validator requires a substantive reference and review note. Confirm the issue exists in the [review register](review-register.md) during peer review.

## Add mappings and commands

Use the physical feature identifier as the key in `src/data/coding-standards/baseline.yaml` and `scdot.yaml`. Record the applicable code, source, reconciliation and review status. In the baseline entry, `code` is the adopted input code, `legacyCodes` are quoted numeric strings and `aliases` are historical names. Preserve distinct original codes in `sourceCodes` with their individual source references. In the SCDOT entry, `code` is the agency reference code. Add source-specific attributes, examples, geometry and DTM guidance to the corresponding mapping.

Leave `code` absent for unresolved assignments and provide a review issue and note. Keep a competing source code in the reference mapping or in `sourceCodes`. Duplicate baseline input codes fail the build. Repeated SCDOT reference codes require documented review on the affected mappings. A point or line code outside the baseline convention requires a source-backed `exception` with a reason. A provisional code must match the SCDOT record and meet the baseline convention. A reviewer still needs to confirm that the physical feature has no CEC equivalent.

When documented by the source, record the line identifier range and multiple-coding rules under the baseline `conventions`. Put linework commands under `commands` with their code, title, syntax, behavior and sources. Add examples only when verified.

## Validate

Run `pnpm check`, `pnpm build` and `pnpm check:links`. Build validation checks relationships and coding rules. The generated review index includes unassigned baseline codes, provisional assignments, documented exceptions and explicit review items. The DTM indexes list each source standard independently. When the published feature collection is empty, Astro emits an empty-collection warning and the feature indexes display their empty states.
