<template>
  <mk-action-sheet
    title="Meeting notes"
    description="Choose what to do with this copy."
    :items="items"
    @select="run"
  >
    <template #trigger><mk-button variant="surface">Share note</mk-button></template>
  </mk-action-sheet>
</template>

<script setup lang="ts">
const items = [
  { id: 'copy-link', label: 'Copy link' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'delete', label: 'Delete note', destructive: true },
];
const run = (id: string) => console.log(id);
</script>
