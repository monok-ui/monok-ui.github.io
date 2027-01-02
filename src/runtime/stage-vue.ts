import { defineComponent, h } from 'vue';
import type { Component } from 'vue';

/** Wraps a Vue example of a feature component (styles on this site are React only). */
export function onVueStage(Example: Component): Component {
  return defineComponent({
    name: 'VueStage',
    setup() {
      return () => h('div', { class: 'mk-feature-stage', 'data-style-stage': '', style: { width: '100%' } }, [h(Example)]);
    },
  });
}
