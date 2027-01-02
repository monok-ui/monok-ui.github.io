import { defineComponent, h, onBeforeUnmount, onMounted, ref, type Component } from 'vue';
import { Theme } from '@monok-ui/sculpted-solid/vue';
import { readMode, subscribeToMode } from './design';

/** Gives a Vue example the color mode of the site. */
export function onVueStage(Example: Component): Component {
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
