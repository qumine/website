import { defineConfig } from 'astro/config';
import { site } from './url.mjs';

export default defineConfig({
  site: site.origin,
  trailingSlash: 'always',
});
