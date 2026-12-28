<template>
  <mk-sheet v-model:open="open" title="Filter tasks" :detents="[0.45, 0.85]">
    <template #trigger><mk-button variant="surface">Filters</mk-button></template>
    <mk-select v-model="status" label="Status" :items="statuses" />
    <mk-checkbox v-model="mine" label="Only tasks assigned to me" />
    <template #footer><mk-button @press="open = false">Show tasks</mk-button></template>
  </mk-sheet>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
const status = ref('open');
const mine = ref(false);
const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];
</script>
