# Contributing

Use a focused branch such as `docs/control-source-review` or `feat/feature-indexes`. Run the checks in the [README](README.md), use conventional commits and open a PR against `main`. Before pushing, run `pnpm review:local` from the public PR branch with the intended changes staged or committed. The command compares committed and staged changes with `origin/main` using your authenticated CodeRabbit CLI. Stage intended tracked edits or set them aside before reviewing. Verify the findings against the current changes, address valid findings and rerun the relevant checks and CodeRabbit before pushing. Include affected pages, source references, validation results and unresolved review items.

| Change                | Review focus                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| Formatting            | Check rendering and preserve the text and values.                                              |
| Editorial             | Verify that wording preserves technical meaning and scope.                                     |
| Technical             | Cite source sections and pages, describe the proposed change, and request technical review.    |
| Organizational policy | Identify affected responsibilities, decisions and approvals. Obtain policy review.             |
| Feature coding        | Document code collisions, aliases, geometry, DTM treatment, syntax and field-to-finish impact. |
| Software              | Describe behavior changes and verify relevant development and production paths.                |

Use a new issue ID in the [review register](docs/review-register.md) for discrepancies. Record decisions there and update the source mapping when content is approved and implemented. For new physical features, use a stable descriptive ID and update coding standards independently. For illustrations, include provenance, reuse permissions, modifications, accessible descriptions and technical sign-off in the [asset register](docs/asset-register.md).
