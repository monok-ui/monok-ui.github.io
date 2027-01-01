import { onUnmounted, ref } from 'vue';

/** `theme.js` keeps the color mode of the site on the html element, also inside this frame. */
export function useSiteMode() {
  const root = document.documentElement;
  const read = () => (root.getAttribute('data-mk-mode') === 'dark' ? 'dark' : 'light');
  const mode = ref<'light' | 'dark'>(read());
  const observer = new MutationObserver(() => (mode.value = read()));
  observer.observe(root, { attributeFilter: ['data-mk-mode'] });
  onUnmounted(() => observer.disconnect());
  return mode;
}

/** Follows the global design style selected in the header (`solid` or `glass` on uni-app). */
export function useSiteDesign() {
  const root = document.documentElement;
  const read = () => (root.getAttribute('data-site-design') === 'glass' ? 'glass' : 'solid');
  const design = ref<'solid' | 'glass'>(read());
  const observer = new MutationObserver(() => (design.value = read()));
  observer.observe(root, { attributeFilter: ['data-site-design'] });
  onUnmounted(() => observer.disconnect());
  return design;
}
