/** Shared search query and scroll persistence across Liquid Glass islands on the same page. */
let query = '';
const listeners = new Set<() => void>();

export function getSearchQuery(): string {
  return query;
}

export function setSearchQuery(next: string): void {
  if (next === query) return;
  query = next;
  listeners.forEach((listener) => listener());
}

export function subscribeSearchQuery(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const OVERVIEW_SCROLL_KEY = 'lg-scroll-overview';
export const RAIL_SCROLL_KEY = 'lg-scroll-rail';

export function readScroll(key: string): number | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}

export function saveScroll(key: string, top: number): void {
  try {
    sessionStorage.setItem(key, String(Math.max(0, Math.round(top))));
  } catch {
    // Private windows can block sessionStorage.
  }
}
