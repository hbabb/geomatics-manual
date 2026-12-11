# Feature code crosswalk

Maintain the CEC-to-SCDOT crosswalk in the canonical Markdown feature records and the baseline and SCDOT YAML mappings. Use the [recorded comparisons](feature-code-discrepancies.md) and the [technical review register](review-register.md) when reconciling assignments. The built manual presents baseline feature indexes.

## Record a physical feature

Create a flat Markdown file in `src/content/features/` named for the physical feature, with a stable kebab-case identifier. Retain its filename when source codes change. Set its title, category, geometry, physical description, review status and sources in frontmatter. Put measurement locations, collection procedure, shared attributes and quality checks in the Markdown body under descriptive headings. Keep optional sections limited to supported information. For each illustrated measurement location, record the local image reference, descriptive alt text, caption and source, and add its provenance record to the [asset register](asset-register.md).

Use source objects with `document`, `section` and one-based physical `pdfPages`. In YAML, quote `pdfPages` values so they are strings, including single pages such as `pdfPages: "14"`. Add `printedPages` where available. Use `cec` or `scdot` for the document identifier. Use `REV-…` issue references and notes for unresolved requirements. The validator checks that the issue and note are nonempty strings. During peer review, assess whether both are substantive and confirm the issue exists in the [review register](review-register.md).

## Add mappings and commands

Use the physical feature identifier as the key in `src/data/coding-standards/baseline.yaml` and `scdot.yaml`. Record the applicable code, source, reconciliation and review status. In the baseline entry, `code` is the adopted input code, `legacyCodes` are quoted numeric strings and `aliases` are historical codes written as uppercase code-shaped strings. Record original CEC codes in `sourceCodes` with their individual source references and printed labels, even when the adopted baseline code has the same spelling. In the SCDOT entry, `code` is the agency reference code. Add source-specific attributes, examples, geometry and DTM guidance to the corresponding mapping.

Leave `code` absent for unresolved assignments and provide a review issue and note. Keep a competing source code in the reference mapping or in `sourceCodes`. Duplicate baseline input codes fail the build. Repeated SCDOT reference codes require documented review on the affected mappings. A point or line code outside the baseline convention requires a source-backed `exception` with a reason. A provisional code must match the SCDOT record and meet the baseline convention. A reviewer still needs to confirm that the physical feature has no CEC equivalent.

Before assigning the first baseline code, define `conventions.point.codeLength`, `conventions.line.codeLength`, `conventions.line.requiresIdentifier`, `conventions.multipleCoding.enabled`, `conventions.multipleCoding.symbolFirst` and a nonempty `conventions.sources` list. Add `conventions.line.identifierRange` with `min` and `max` when the source documents that range. Put linework commands under `commands` with their code, title, syntax, behavior and sources. Add examples only when verified.

## Validate

Run `pnpm check`, `pnpm build` and `pnpm check:links`. Build validation checks relationships and coding rules. The published included, excluded and conditional DTM indexes use baseline classifications. During peer review, check canonical feature records and both mappings for unresolved assignments, provisional codes, exceptions and source-specific DTM classifications. Confirm that open decisions have matching records in the [technical review register](review-register.md). When the published feature collection is empty, Astro emits an empty-collection warning and the feature indexes display their empty states.

See [feature source verification](feature-source-verification.md) for the source table counts and the unresolved geometry, DTM and code issues identified before reconciliation.
