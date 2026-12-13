// @ts-check
import { defineConfig } from 'astro/config';

// Production (default): served at https://luminariexpanse.com from the domain root, indexable.
// Legacy staging build: LX_PREVIEW=1 restores the /luminariexpanse-site base with noindex.
const production = process.env.LX_PREVIEW !== '1';

export default defineConfig({
  site: production ? 'https://luminariexpanse.com' : 'https://ailaboratorydesk.github.io',
  base: production ? '/' : '/luminariexpanse-site',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  compressHTML: false,
});
