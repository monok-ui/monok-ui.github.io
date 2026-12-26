import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import PresetControls from './PresetControls.vue';
import './tokens.generated.css';
import './custom.css';

async function applyAnchorAliasRedirect(): Promise<void> {
  if (typeof window === 'undefined' || !window.location.hash) return;
  try {
    const res = await fetch('/redirect-aliases.json');
    if (!res.ok) return;
    const aliases = (await res.json()) as Record<string, string>;
    const key = `${window.location.pathname}${window.location.hash}`;
    const target = aliases[key];
    if (target) {
      window.location.replace(target);
    }
  } catch {
    // Non-fatal in offline/dev environments
  }
}

function restorePreferences(): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  const preset = window.localStorage.getItem('mk-docs-preset') || 'crisp';
  const dir = window.localStorage.getItem('mk-docs-dir') || 'ltr';
  html.setAttribute('data-mk-design', 'solid');
  html.setAttribute('data-mk-preset', preset);
  html.setAttribute('dir', dir);
  const syncMode = () => {
    html.setAttribute('data-mk-mode', html.classList.contains('dark') ? 'dark' : 'light');
  };
  syncMode();
  const observer = new MutationObserver(syncMode);
  observer.observe(html, { attributes: true, attributeFilter: ['class'] });
}

const theme: Theme = {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(PresetControls),
    });
  },
  enhanceApp({ router }) {
    if (typeof window !== 'undefined') {
      restorePreferences();
      void applyAnchorAliasRedirect();
      router.onAfterRouteChange = () => {
        void applyAnchorAliasRedirect();
      };
    }
  },
};

export default theme;
