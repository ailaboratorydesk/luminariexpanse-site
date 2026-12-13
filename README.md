# luminariexpanse-site

Production site for https://luminariexpanse.com (moved from WordPress.com), built with Astro and deployed to GitHub Pages.

**Status: live.** Served at https://luminariexpanse.com (custom domain via `public/CNAME`, DNS at Cloudflare), indexable, robots.txt allows all crawlers.

- `src/mirror/*.html`: page HTML copied from the public site (no WordPress login used). `__LXBASE__` is replaced with the Astro `base` at build time.
- `src/mirror/routes.json`: the live URL list plus redirect stubs for URLs that can't map one-to-one.
- `public/`: images, theme CSS, fonts and scripts copied from the public site, at their original paths.
- Deploys run from the `main` branch (`.github/workflows/deploy.yml`).
- `npm test` builds and runs `scripts/check-build.mjs` (routes, robots/noindex, local links, email and secret hygiene, CNAME).

Production is the default build. `LX_PREVIEW=1` restores the old staging build (/luminariexpanse-site base, noindex).
