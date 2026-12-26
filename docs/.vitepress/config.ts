import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..', '..');

export default defineConfig({
  title: 'Monok UI',
  description: '100% MIT, AI-native cross-platform component marketplace & runtime ecosystem',
  lang: 'en-US',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['public/**'],
  head: [
    ['meta', { name: 'theme-color', content: '#0062D6' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Monok UI',
    nav: [
      { text: 'Quick Starts', link: '/quick-start/cli' },
      { text: 'Learn', link: '/learn/' },
      { text: 'Guides', link: '/guides/coexist-design-packs' },
      { text: 'Reference', link: '/reference/' },
      { text: 'Marketplace ↗', link: 'https://monok-ui.github.io/marketplace/website/', target: '_self' },
    ],
    sidebar: [
      {
        text: 'Quick Starts',
        items: [
          { text: 'CLI', link: '/quick-start/cli' },
          { text: 'React', link: '/quick-start/react' },
          { text: 'Vue', link: '/quick-start/vue' },
          { text: 'Angular', link: '/quick-start/angular' },
          { text: 'React Native', link: '/quick-start/react-native' },
          { text: 'uni-app / Mini-Programs', link: '/quick-start/uni-app' },
          { text: 'Web Components', link: '/quick-start/web-components' },
          { text: 'AI / MCP', link: '/quick-start/mcp' },
        ],
      },
      {
        text: 'Learn',
        items: [
          { text: 'Why Monok UI', link: '/learn/' },
          { text: 'Architecture & Entities', link: '/learn/architecture' },
          { text: 'Headless Core', link: '/learn/headless-core' },
          { text: 'Tokens & Design Packs', link: '/learn/tokens-and-design-packs' },
          { text: 'DOM & Accessibility', link: '/learn/dom-and-accessibility' },
          { text: 'Cross-Platform Adapters', link: '/learn/cross-platform-adapters' },
          { text: 'Native Services', link: '/learn/native-services' },
          { text: 'Registry & AI Layer', link: '/learn/registry-and-ai' },
        ],
      },
      {
        text: 'Guides',
        items: [
          { text: 'Coexist multiple Design Packs', link: '/guides/coexist-design-packs' },
          { text: 'Switch Design Packs vs themes', link: '/guides/switch-design-packs-vs-themes' },
          { text: 'Author a Design Pack', link: '/guides/author-design-pack' },
          { text: 'Submit a community Component', link: '/guides/submit-community-component' },
          { text: 'Handle HTTP caching and ETags', link: '/guides/handle-http-caching-and-etags' },
          { text: 'Build localized number inputs', link: '/guides/build-localized-number-inputs' },
          { text: 'Validate CORS and postMessage origins', link: '/guides/validate-cors-and-postmessage-origins' },
          { text: 'Audit CSP headers and nonces', link: '/guides/audit-csp-headers' },
          { text: 'Add a Native Service', link: '/guides/add-native-service' },
          { text: 'Configure an MCP agent', link: '/guides/configure-mcp-agent' },
          { text: 'Run verification gates', link: '/guides/run-verification-gates' },
          { text: 'Deploy the marketplace site', link: '/guides/deploy-marketplace' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Overview & Coverage', link: '/reference/' },
          { text: '@monok-ui/core/kernel', link: '/reference/core-kernel' },
          { text: '@monok-ui/core/presence', link: '/reference/core-presence' },
          { text: '@monok-ui/core/input-group', link: '/reference/core-input-group' },
          { text: '@monok-ui/core/spinner', link: '/reference/core-spinner' },
          { text: '@monok-ui/core/button-group', link: '/reference/core-button-group' },
          { text: '@monok-ui/core/http-header', link: '/reference/core-http-header' },
          { text: '@monok-ui/core/etag', link: '/reference/core-etag' },
          { text: '@monok-ui/core/semver-2', link: '/reference/core-semver-2' },
          { text: '@monok-ui/core/json-pointer', link: '/reference/core-json-pointer' },
          { text: '@monok-ui/core/mime-type', link: '/reference/core-mime-type' },
          { text: '@monok-ui/core/drawer-mode', link: '/reference/core-drawer-mode' },
          { text: '@monok-ui/core/external-link-rel', link: '/reference/core-external-link-rel' },
          { text: '@monok-ui/core/base64-url', link: '/reference/core-base64-url' },
          { text: '@monok-ui/core/csp-nonce', link: '/reference/core-csp-nonce' },
          { text: '@monok-ui/core/number-field', link: '/reference/core-number-field' },
          { text: '@monok-ui/core/accept-language', link: '/reference/core-accept-language' },
          { text: '@monok-ui/core/fieldset', link: '/reference/core-fieldset' },
          { text: '@monok-ui/core/safe-origin', link: '/reference/core-safe-origin' },
          { text: '@monok-ui/core/separator', link: '/reference/core-separator' },
          { text: '@monok-ui/core/csp-policy', link: '/reference/core-csp-policy' },
          { text: '@monok-ui/core/progress-label', link: '/reference/core-progress-label' },
          { text: '@monok-ui/core/range-header', link: '/reference/core-range-header' },
          { text: '@monok-ui/core/kbd-chord', link: '/reference/core-kbd-chord' },
          { text: '@monok-ui/core/link-header', link: '/reference/core-link-header' },
          { text: '@monok-ui/core/skeleton-a11y', link: '/reference/core-skeleton-a11y' },
          { text: '@monok-ui/core/content-encoding', link: '/reference/core-content-encoding' },
          { text: '@monok-ui/core/highlight-match', link: '/reference/core-highlight-match' },
          { text: '@monok-ui/core/hsts-header', link: '/reference/core-hsts-header' },
          { text: '@monok-ui/core/vary-header', link: '/reference/core-vary-header' },
          { text: '@monok-ui/core/download-trigger', link: '/reference/core-download-trigger' },
          { text: '@monok-ui/core/http-status', link: '/reference/core-http-status' },
          { text: '@monok-ui/core/aspect-crop', link: '/reference/core-aspect-crop' },
          { text: '@monok-ui/tokens', link: '/reference/tokens' },
          { text: '@monok-ui/dom', link: '/reference/dom' },
          { text: '@monok-ui/registry-schema', link: '/reference/registry-schema' },
          { text: '@monok-ui/cli', link: '/reference/cli' },
          { text: '@monok-ui/mcp', link: '/reference/mcp' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/monok-ui/monok-ui' },
    ],
    editLink: {
      pattern: 'https://github.com/monok-ui/monok-ui.github.io/edit/master/docs/:path',
      text: 'Edit this page on GitHub',
    },
    search: {
      provider: 'local',
    },
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Monok UI Contributors',
    },
  },
  markdown: {
    headers: {
      level: [2, 3],
    },
    config(md) {
      // Allow :::aside Title ... ::: collapsible depth blocks and :::fold Title ... ::: code folds
      const defaultRenderFence = md.renderer.rules.fence?.bind(md.renderer.rules);
      if (defaultRenderFence) {
        md.renderer.rules.fence = (tokens, idx, options, env, self) => {
          const token = tokens[idx];
          const info = token.info.trim();
          if (info.includes('fold')) {
            const cleanInfo = info.replace(/\bfold\b/g, '').trim();
            token.info = cleanInfo;
            return `<details class="mk-fold"><summary>Show setup &amp; imports</summary>\n${defaultRenderFence(tokens, idx, options, env, self)}\n</details>\n`;
          }
          return defaultRenderFence(tokens, idx, options, env, self);
        };
      }
      // Keep generated redirect-aliases note fresh if present
      void fs.existsSync(path.join(rootDir, 'redirects.json'));
    },
  },
});
