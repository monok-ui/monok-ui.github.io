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

/** Light or dark for the whole site. The choice is kept. */
export function chooseMode(mode: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-mk-mode', mode);
  try {
    localStorage.setItem('monok-mode', mode);
  } catch {
    // Private windows can block storage. The choice then lasts for this page.
  }
}
