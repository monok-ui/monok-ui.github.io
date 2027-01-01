import { computed, defineComponent, h, onBeforeUnmount, onMounted, provide, ref, type Component } from 'vue';
import { DESIGN_SCOPE_KEY, type VueDesignScope } from '@monok-ui/vue/provider';
import { designsForComponent } from '../lib/designs';
import { readDesign, readMode, resolveStageDesign, subscribeToDesign, subscribeToMode } from './design';

/**
 * Provides the active Design Pack context to Vue portaled overlays without rendering an extra DOM
 * wrapper that could freeze `data-mk-mode` during SSR before `client:visible` hydration.
 */
export function onVueStage(Example: Component, slug?: string): Component {
  const supported = slug ? designsForComponent(slug) : undefined;
  return defineComponent({
    name: 'VueDesignStage',
    setup() {
      const chosen = ref('solid');
      const mode = ref<'light' | 'dark'>('light');
      let stopDesign = () => {};
      let stopMode = () => {};

      onMounted(() => {
        chosen.value = readDesign();
        mode.value = readMode();
        stopDesign = subscribeToDesign(() => {
          chosen.value = readDesign();
        });
        stopMode = subscribeToMode(() => {
          mode.value = readMode();
        });
      });

      onBeforeUnmount(() => {
        stopDesign();
        stopMode();
      });

      const scope = computed<VueDesignScope>(() => {
        const effective = resolveStageDesign(chosen.value, supported);
        return { design: effective.id, preset: effective.preset, mode: mode.value };
      });
      provide(DESIGN_SCOPE_KEY, scope);

      return () => h(Example);
    },
  });
}
