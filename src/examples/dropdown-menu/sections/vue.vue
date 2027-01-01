<script setup lang="ts">
import { ref } from 'vue';
import { Button, DropdownMenu, type VueMenuEntry } from '@monok-ui/sculpted-solid/vue';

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
  <DropdownMenu align="end" :items="items">
    <template #trigger><Button variant="surface">Sort: {{ sort }}</Button></template>
  </DropdownMenu>
</template>
