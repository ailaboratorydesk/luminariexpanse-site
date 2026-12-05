# luminariexpanse-site

Static copy of https://luminariexpanse.com (currently on WordPress.com), built with Astro and deployed to GitHub Pages.

**Status: staging preview only.** The live site is unchanged. The preview at https://ailaboratorydesk.github.io/luminariexpanse-site/ carries `noindex,nofollow` on every page and a robots.txt that blocks all crawlers. There is no custom domain and no CNAME file.

- `src/mirror/*.html`: page HTML copied from the public site (no WordPress login used). `__LXBASE__` is replaced with the Astro `base` at build time.
- `src/mirror/routes.json`: the live URL list plus redirect stubs for URLs that can't map one-to-one.
- `public/`: images, theme CSS, fonts and scripts copied from the public site, at their original paths.
- Deploys run from the `preview` branch (`.github/workflows/deploy.yml`).
- `npm test` builds and runs `scripts/check-build.mjs` (routes, noindex, local links, email and secret hygiene, no CNAME).

Cutover (only on Daniel's go-ahead): build with `LX_PRODUCTION=1` (root base, indexable), add the CNAME, then change DNS.
