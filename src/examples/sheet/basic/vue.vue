<script setup lang="ts">
import { MkButton, MkCheckbox, MkSelect, MkSheet } from '@monok-ui/vue';

const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];
</script>

<template>
  <MkSheet title="Filter tasks">
    <template #trigger><MkButton variant="surface">Filters</MkButton></template>
    <div style="display: grid; gap: 20px; margin-block-start: 16px">
      <MkSelect label="Status" :items="statuses" default-value="open" />
      <MkCheckbox label="Only tasks assigned to me" />
    </div>
    <template #footer="{ close }"><MkButton @click="close">Show tasks</MkButton></template>
  </MkSheet>
</template>
