import { defineComponent, h, onBeforeUnmount, onMounted, ref, type Component } from 'vue';
import { Theme as GlassTheme } from '@monok-ui/liquid-glass/vue';
import { Theme as SolidTheme } from '@monok-ui/sculpted-solid/vue';
import type { DesignStyle } from '../lib/designs';
import { readMode, subscribeToMode } from './design';

/** Gives a Vue example the color mode of the site. */
export function onVueStage(Example: Component, design: DesignStyle['id']): Component {
  const Theme = design === 'glass' ? GlassTheme : SolidTheme;
  return defineComponent({
    name: 'VueStage',
    setup() {
      const mode = ref<'light' | 'dark' | 'system'>('system');
      let stop = () => {};
      onMounted(() => {
        mode.value = readMode();
        stop = subscribeToMode(() => (mode.value = readMode()));
      });
      onBeforeUnmount(() => stop());
      return () => h(Theme, { mode: mode.value }, () => h(Example));
    },
  });
}
