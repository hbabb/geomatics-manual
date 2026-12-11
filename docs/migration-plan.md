# Migration plan

Use staged PRs and pause after each PR for reviewer direction. PRs track infrastructure, source assessment and authorized manual content. The project owner confirmed publication authorization for migrated content. Use one site for the manual. Maintain source traceability and the review register in repository documentation.

1. Verify subsection boundaries and individually inventory tables, photographs, diagrams, examples, forms and checklists against the source pages. Review all nine CEC exhibits and SCDOT Section 5 in detail. Record missing attachments.
2. Prepare authorized source-derived drafts in the manual app and include them in the normal production build. Keep source PDFs, intermediate extraction files and restricted assets out of public branches and PRs.
3. Establish the Astro and Starlight foundation with source-independent build, validation and deployment configuration. Use only approved material in distributable builds.
4. Migrate verified CEC content and reconcile codes under the authorized workflow. Preserve source precedence, stable physical feature IDs and independent coding standards. Hold conflicting requirements for technical review.
5. Add verified and authorized illustrations, forms, checklists and supplemental SCDOT guidance. Review every rendered asset against its source.
6. Validate content fidelity, generated routes and indexes, Pagefind, accessibility, print layouts and container behavior before considering deployment. Protect every production URL with the external gateway and verify anonymous access at that boundary.

The [inventory](source-inventory.md), [comparison](source-comparison.md), [mapping](source-mapping.md), [asset register](asset-register.md) and [review register](review-register.md) track the assessment.

## Review the manual in the app

Create draft pages under `src/content/docs/` and put approved technical images under `src/assets/`. Include both in the normal documentation PR. Record source citations in the source mapping and unresolved decisions in the technical review register. State technical limitations in the affected procedure.

Run `pnpm dev` from the project root to view the current draft. Restart the dev server after adding pages to a previously unused subject group so the navigation can discover the new directory.

### Validate an exact pull request snapshot

Use an index export to verify the exact tracked snapshot when there are unstaged changes or local inputs. `.git/info/exclude` affects Git's handling of untracked files. Prettier can still read excluded files, and Astro can build them if they are under its content paths. Stage the intended PR changes before exporting.

```sh
(
  set -eu
  check_dir=$(mktemp -d)
  trap 'rm -rf -- "$check_dir"' EXIT
  trap 'exit 1' HUP INT TERM
  git checkout-index --all --prefix="$check_dir/"
  cd "$check_dir"
  pnpm install --frozen-lockfile
  pnpm check
  pnpm lint
  pnpm format:check
  pnpm build
  pnpm check:links
)
```

Run `pnpm review:local` from the Git checkout so CodeRabbit can compare the tracked changes against `origin/main`.
