/** The platform the reader chose. `public/theme.js` sets it before the page is drawn. */
export const readPlatform = () => document.documentElement.getAttribute('data-platform') ?? 'react';
export const readPlatformOnServer = () => 'react';

export function subscribeToPlatform(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-platform'] });
  return () => observer.disconnect();
}

export function choosePlatform(platform: string): void {
  document.documentElement.setAttribute('data-platform', platform);
  try {
    localStorage.setItem('monok-platform', platform);
  } catch {
    // Private windows can block storage. The choice then lasts for this page.
  }
  const url = new URL(location.href);
  if (!url.searchParams.has('platform')) return;
  // A shared link chose the platform. The reader's own choice now replaces it.
  url.searchParams.delete('platform');
  history.replaceState(history.state, '', url);
}
