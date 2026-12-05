// @ts-check
import { defineConfig } from 'astro/config';

// Preview (default): served from https://ailaboratorydesk.github.io/luminariexpanse-site/ with noindex.
// Production cutover: build with LX_PRODUCTION=1 to serve at the domain root, indexable.
const production = process.env.LX_PRODUCTION === '1';

export default defineConfig({
  site: production ? 'https://luminariexpanse.com' : 'https://ailaboratorydesk.github.io',
  base: production ? '/' : '/luminariexpanse-site',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  compressHTML: false,
});
