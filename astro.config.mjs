import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';
import { redirects } from './redirects.mjs';

export default defineConfig({
  site: 'https://monok-ui.github.io',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
  redirects,
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },
  vite: {
    resolve: { dedupe: ['react', 'react-dom'] },
    ssr: { noExternal: [/^@monok-ui\//] },
    server: { fs: { allow: ['..'] } },
  },
});
