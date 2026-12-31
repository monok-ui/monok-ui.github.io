<template>
  <mk-dropdown-menu label="Sort" :items="items" @select="(id: string) => (sort = names[id])">
    <template #trigger><mk-button variant="surface">Sort: {{ sort }}</mk-button></template>
  </mk-dropdown-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const names: Record<string, string> = { new: 'Newest', old: 'Oldest', az: 'A to Z' };
const sort = ref('Newest');
const items = [
  { type: 'label', label: 'By date' },
  { id: 'new', label: 'Newest first' },
  { id: 'old', label: 'Oldest first' },
  { type: 'label', label: 'By name' },
  { id: 'az', label: 'A to Z' },
];
</script>
