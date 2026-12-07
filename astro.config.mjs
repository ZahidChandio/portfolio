import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.zahidchandio.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
