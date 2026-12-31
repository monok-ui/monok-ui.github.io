<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkDropdownMenu, type VueMenuEntry } from '@monok-ui/vue';

const sort = ref('Newest');
const items: VueMenuEntry[] = [
  { type: 'label', label: 'By date' },
  { id: 'new', label: 'Newest first', onSelect: () => (sort.value = 'Newest') },
  { id: 'old', label: 'Oldest first', onSelect: () => (sort.value = 'Oldest') },
  { type: 'label', label: 'By name' },
  { id: 'az', label: 'A to Z', onSelect: () => (sort.value = 'A to Z') },
];
</script>

<template>
  <MkDropdownMenu align="end" :items="items">
    <template #trigger><MkButton variant="surface">Sort: {{ sort }}</MkButton></template>
  </MkDropdownMenu>
</template>
