import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://buuren.ai',
  trailingSlash: 'always',
  // Alles als los bestand: het beveiligingsbeleid (CSP) in netlify.toml staat geen inline scripts toe.
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
