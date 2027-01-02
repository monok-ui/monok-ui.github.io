import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import angular from '@analogjs/astro-angular';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { defineConfig } from 'astro/config';
import { redirects } from './redirects.mjs';

/** React Native has no browser build of its own. An absolute path keeps every import on one copy. */
const reactNativeWeb = fileURLToPath(new URL('./node_modules/react-native-web/dist/index.js', import.meta.url));
const req = createRequire(import.meta.url);
const reactNativeSvgWeb = req.resolve('react-native-svg/lib/module/ReactNativeSVG.web.js', {
  paths: [fileURLToPath(new URL('../monok-ui/components/player-card', import.meta.url))],
});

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
      alias: [
        { find: /^react-native(-web)?$/, replacement: reactNativeWeb },
        { find: /^react-native-svg$/, replacement: reactNativeSvgWeb },
      ],
      extensions: ['.web.mjs', '.web.js', '.web.mts', '.web.ts', '.web.jsx', '.web.tsx', '.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
      dedupe: ['react', 'react-dom', 'vue', '@angular/core', '@angular/common', '@angular/forms', 'rxjs'],
    },
    // Linked packages and their icons must use this site's copy of React.
    ssr: { noExternal: [/^@monok-ui\//, /^lucide-react/, /^@lucide\//, 'react-native-web', 'react-native-svg'] },
    optimizeDeps: { include: ['@monok-ui/player-card/angular', '@monok-ui/waveform/angular', '@monok-ui/track-list/angular', '@monok-ui/glow-tile/angular'] },
    server: { fs: { allow: ['..'] } },
  },
});
