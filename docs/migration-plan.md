# Migration plan

Use staged PRs and pause after each PR for reviewer direction. Public PRs track infrastructure, source assessment and review metadata. The project owner confirmed publication authorization. The initial team release still needs an approved private destination and confirmation of any asset-specific terms.

1. Verify subsection boundaries and individually inventory tables, photographs, diagrams, examples, forms and checklists against the source pages. Review all nine CEC exhibits and SCDOT Section 5 in detail. Record missing attachments.
2. Prepare source-derived drafts in the existing manual app while the private team destination is pending. Keep source files, extraction output, adapted procedures and restricted assets out of public branches and PRs.
3. Establish the Astro and Starlight foundation with source-independent build, validation and deployment configuration. Use only approved material in distributable builds.
4. Migrate verified CEC content and reconcile codes under the authorized workflow. Preserve source precedence, stable physical feature IDs and independent coding standards. Hold conflicting requirements for technical review.
5. Add verified and authorized illustrations, forms, checklists and supplemental SCDOT guidance. Review every rendered asset against its source.
6. Validate content fidelity, generated routes and indexes, Pagefind, accessibility, print layouts and container behavior before considering deployment. Protect every production URL with the external gateway and verify anonymous access at that boundary.

The [inventory](source-inventory.md), [comparison](source-comparison.md), [mapping](source-mapping.md), [asset register](asset-register.md) and [review register](review-register.md) track the assessment.

## Local migration

Keep one Astro app. Add draft pages to the root app’s `src/content/docs/` subject directories and put their illustrations under `src/assets/`. For source-derived files that must stay local, list their exact paths in the checkout’s Git exclude file and verify those paths with `git check-ignore` before staging public changes.

Run `pnpm dev` from the project root to view the draft pages. Run `pnpm build` and `pnpm check:links` from the same directory to verify navigation and references. Restart the dev server after first adding pages to a previously unused subject group.

Review the public PR from tracked changes using `pnpm review:local`. Keep the locally built site private while it includes source-derived drafts.

### Public PR checks

`.git/info/exclude` controls Git's handling of untracked drafts. Prettier can still read those files, and Astro will build them when they are in the app's content directories. Run public checks in a temporary export of the Git index. This includes the committed and staged files selected for the PR, with local drafts and unstaged edits outside the export. Stage the intended public changes first.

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

The export is for validation. Continue developing and running the manual from the project root. Run `pnpm review:local` from the Git checkout so CodeRabbit can compare the public changes against `origin/main`.
