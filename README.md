# Survey & Geomatics Technical Manual

This technical documentation project serves field crews, office staff and reviewers supporting civil infrastructure, utility-scale solar and wind, substations and transmission projects. Version 0.1.0 is a **baseline draft pending technical review**. The public repository contains site infrastructure, repository documentation and source assessment records. The website currently contains the introduction and the generated feature library and index structure.

The [CEC Survey Manual and SCDOT source inventory](docs/source-inventory.md) records source editions, page locations and missing items. Obtain the applicable permissions before adapting or distributing source material, including in a restricted review environment. Preserve attributions and applicable copyright notices. Store source PDFs, project examples, workbooks and extraction output locally outside published content.

## Repository layout

- `src/content/docs/` holds published Markdown pages.
- `src/content.config.ts` registers Astro content collections.
- `src/content/features/` and `src/data/coding-standards/` hold independent feature definitions and mappings. [Feature crosswalk guidance](docs/feature-code-crosswalk.md) describes the data and generated routes.
- `src/styles/` holds print styles.
- `docs/` holds assessment records, authoring guidance and the roadmap.
- `Dockerfile`, `Caddyfile` and `compose.yaml` package the static site.

## Develop and validate

Use Node.js 24 or 26 and pnpm 12.29.0. Install the pinned package manager with `npm install --global pnpm@12.29.0` if needed.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm lint
pnpm format:check
pnpm build
pnpm check:links
pnpm preview
```

Astro builds static HTML to `dist/`. Starlight provides navigation, themes and Pagefind search. Use the production preview to test search. Run `pnpm format` to apply formatting. GitHub Actions runs validation on pull requests and changes to main.

## Run the container

Use Docker with Compose.

```sh
docker compose config
docker compose build
docker compose up -d
```

The container serves HTTP on port 8080. Compose maps it to `http://127.0.0.1:8080`; set `MANUAL_PORT` to choose a different local port.

For deployment after approval, point a host-local gateway or tunnel agent at the localhost port. A containerized connector on the same Docker host can use a shared network configured by the operator, with `manual:8080` as its upstream. For gateways on separate hosts, use a tunnel agent on or connected privately to the application host. The gateway owns authentication and public TLS. Caddy serves static files on the private upstream.

Before allowing reviewer access, use an anonymous session to request the home page, a deep link, Pagefind entry and index assets, JavaScript and any illustration or downloadable material. Each request must be denied or sent through the login flow. Repeat with an authorized account to confirm successful access. Verify that external clients cannot reach the origin port directly.

## Contribute

Use a conventional branch and commit, open a focused PR and pause at each review checkpoint. Identify changes to technical meaning, feature codes and organizational requirements explicitly. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [review register](docs/review-register.md).
