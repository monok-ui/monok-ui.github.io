<script setup lang="ts">
import { ref } from 'vue';
import { MkActionSheet, MkButton } from '@monok-ui/vue';

const choice = ref('None yet');
const items = [
  { id: 'copy-link', label: 'Copy link' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'delete', label: 'Delete note', destructive: true },
];
</script>

<template>
  <div style="display: grid; gap: 12px; justify-items: start">
    <MkActionSheet
      title="Meeting notes"
      description="Choose what to do with this copy."
      :items="items"
      @select="choice = $event"
    >
      <template #trigger><MkButton variant="surface">Share note</MkButton></template>
    </MkActionSheet>
    <span style="font-size: 13px">Last choice: {{ choice }}</span>
  </div>
</template>
