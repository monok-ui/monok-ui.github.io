<script setup lang="ts">
import { MkEditMenu, type VueEditMenuItem } from '@monok-ui/vue';

const items: VueEditMenuItem[] = [
  { id: 'copy', label: 'Copy', onSelect: () => console.log('copy') },
  { id: 'highlight', label: 'Highlight', onSelect: () => console.log('highlight') },
  { id: 'comment', label: 'Comment', onSelect: () => console.log('comment') },
  { id: 'translate', label: 'Translate', onSelect: () => console.log('translate') },
];
</script>

<template>
  <MkEditMenu :items="items">
    <p>Release notes for version two include shorter menus and cleaner contrast.</p>
  </MkEditMenu>
</template>
