# Open Gaming Collective Website

Site for <https://opengamingcollective.org>, built with Astro and deployed to GitHub Pages.

## Stack

- Astro 6 (static output)
- Single direct dependency: `astro`
- GitHub Pages Actions workflow using the current Pages action line

## Local Development

```bash
pnpm install
pnpm run dev
```

Use Node 22.12.0 or newer.

## Build

```bash
pnpm run build
```

## Governance Content

The `/governance` pages are built directly from the Markdown files in
[organization-governance](https://github.com/OpenGamingCollective/organization-governance)
(every `.md` except the root `README.md`), one page per document.

Locally, the build reads a sibling clone at `../organization-governance`
(whatever branch it has checked out). Point it elsewhere with:

```bash
GOVERNANCE_DIR=/path/to/organization-governance pnpm dev
```

In CI, the deploy workflow checks out that repo's `main` into
`.external/organization-governance`. The site redeploys whenever governance or
infra pushes to `main`: their `notify-website` workflow sends a
`repository_dispatch` (`upstream-content-updated`) using the
`WEBSITE_DISPATCH_TOKEN` secret.

## Analytics (Plausible)

Plausible is loaded in [`src/layouts/Layout.astro`](src/layouts/Layout.astro) using the current site-specific Fyra Labs loader.

- `PUBLIC_PLAUSIBLE_SRC` overrides the loader URL when the Plausible dashboard rotates the snippet.

Current default:

```html
<script
  async
  src="https://plausible.fyralabs.com/js/pa-Av8t5p_IhtWvSrWMuykqq.js"
></script>
```

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:

1. Installs dependencies with `pnpm install --frozen-lockfile`
2. Audits production dependencies with `pnpm audit --prod`
3. Builds the site with `pnpm run build`
4. Uploads the generated `dist/` artifact
5. Deploys to GitHub Pages

The production target is the custom domain, not the repository Pages path. Astro is configured with `site: https://opengamingcollective.org` and no `base`, which is the documented setup for a GitHub Pages custom domain.

Custom domain is handled via [`public/CNAME`](public/CNAME), plus the GitHub Pages repository settings and DNS records for the apex domain.
