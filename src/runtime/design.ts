import { designById, designIds, type DesignStyle } from '../lib/designs';

/** The design style the reader chose. `public/theme.js` sets it before the page is drawn. */
export const readDesign = (): DesignStyle['id'] => {
  const value = document.documentElement.getAttribute('data-site-design');
  return designIds.includes(value as DesignStyle['id']) ? (value as DesignStyle['id']) : designIds[0]!;
};

export const readDesignOnServer = (): DesignStyle['id'] => designIds[0]!;

export function subscribeToDesign(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-site-design'] });
  return () => observer.disconnect();
}

export function readMode(): 'light' | 'dark' {
  return document.documentElement.getAttribute('data-mk-mode') === 'dark' ? 'dark' : 'light';
}

/** The server cannot know a choice made here before, so its pages follow the system until they start. */
export function readModeOnServer(): 'light' | 'dark' | 'system' {
  return 'system';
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
