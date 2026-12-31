import { fileURLToPath } from 'node:url';
import angular from '@analogjs/astro-angular';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { defineConfig } from 'astro/config';
import { redirects } from './redirects.mjs';

/** React Native has no browser build of its own. An absolute path keeps every import on one copy. */
const reactNativeWeb = fileURLToPath(new URL('./node_modules/react-native-web/dist/index.js', import.meta.url));

export default defineConfig({
  site: 'https://monok-ui.github.io',
  trailingSlash: 'always',
  integrations: [
    react(),
    vue(),
    angular({
      // The library ships one stylesheet, so no Angular component brings its own styles.
      strictStylePlacement: false,
      vite: { tsconfig: fileURLToPath(new URL('./tsconfig.app.json', import.meta.url)) },
    }),
    mdx(),
  ],
  redirects,
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },
  vite: {
    resolve: {
      alias: [{ find: /^react-native(-web)?$/, replacement: reactNativeWeb }],
      dedupe: ['react', 'react-dom', 'vue', '@angular/core', '@angular/common', '@angular/forms', 'rxjs'],
    },
    ssr: { noExternal: [/^@monok-ui\//, 'react-native-web'] },
    optimizeDeps: { include: ['@monok-ui/angular'] },
    server: { fs: { allow: ['..'] } },
  },
});
