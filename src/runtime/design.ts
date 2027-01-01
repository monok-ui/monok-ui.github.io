import { designById, designIds, type DesignStyle } from '../lib/designs';

/** The design style the reader chose. `public/theme.js` sets it before the page is drawn. */
export const readDesign = (): DesignStyle['id'] => {
  const value = document.documentElement.getAttribute('data-site-design');
  return designIds.includes(value as DesignStyle['id']) ? (value as DesignStyle['id']) : 'solid';
};

export const readDesignOnServer = (): DesignStyle['id'] => 'solid';

export function subscribeToDesign(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-site-design'] });
  return () => observer.disconnect();
}

export function readMode(): 'light' | 'dark' {
  return document.documentElement.getAttribute('data-mk-mode') === 'dark' ? 'dark' : 'light';
}

export function readModeOnServer(): 'light' | 'dark' {
  return 'light';
}

export function subscribeToMode(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-mk-mode'] });
  return () => observer.disconnect();
}

export function chooseDesign(design: string): void {
  const next = designById(design).id;
  document.documentElement.setAttribute('data-site-design', next);
  try {
    localStorage.setItem('monok-design', next);
  } catch {
    // Private windows can block storage. The choice then lasts for this page.
  }
  const url = new URL(location.href);
  if (!url.searchParams.has('design')) return;
  url.searchParams.delete('design');
  history.replaceState(history.state, '', url);
}

/** Resolves the effective design and preset for a stage that supports a given set of designs. */
export function resolveStageDesign(chosen: string, supported?: readonly string[]): DesignStyle {
  if (supported && supported.length > 0 && !supported.includes(chosen)) {
    return designById(supported[0]!);
  }
  return designById(chosen);
}
