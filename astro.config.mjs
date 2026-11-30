import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Site estático. Build: npm run build. Saída: dist.
// O Cloudflare publica com `npx wrangler deploy` (wrangler.jsonc).
export default defineConfig({
  site: 'https://bianastasi.com.br',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('.txt'),
    }),
  ],
});
