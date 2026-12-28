<script setup lang="ts">
import { MkActionSheet, MkButton } from '@monok-ui/vue';

const items = [
  { id: 'copy-link', label: 'Copy link' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'delete', label: 'Delete note', destructive: true },
];
const run = (id: string) => console.log(id);
</script>

<template>
  <MkActionSheet
    title="Meeting notes"
    description="Choose what to do with this copy."
    :items="items"
    @select="run"
  >
    <template #trigger><MkButton variant="surface">Share note</MkButton></template>
  </MkActionSheet>
</template>
