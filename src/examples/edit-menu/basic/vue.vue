<script setup lang="ts">
import { ref } from 'vue';
import { EditMenu, type VueEditMenuItem } from '@monok-ui/sculpted-solid/vue';

const last = ref('Select some text above');
const items: VueEditMenuItem[] = [
  { id: 'copy', label: 'Copy', onSelect: () => (last.value = 'Copied') },
  { id: 'highlight', label: 'Highlight', onSelect: () => (last.value = 'Highlighted') },
  { id: 'comment', label: 'Comment', onSelect: () => (last.value = 'Comment added') },
  { id: 'translate', label: 'Translate', onSelect: () => (last.value = 'Translated') },
];
</script>

<template>
  <div style="display: grid; gap: 10px; max-width: 280px">
    <EditMenu :items="items">
      <p style="margin: 0; line-height: 1.5">
        Release notes for version two include shorter menus, faster wheels and cleaner contrast in dark mode.
      </p>
    </EditMenu>
    <span style="font-size: 13px">{{ last }}</span>
  </div>
</template>
