import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.ASTRO_SITE ?? 'https://aaaaash.github.io',
  base: process.env.ASTRO_BASE ?? '/noontide-web',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
