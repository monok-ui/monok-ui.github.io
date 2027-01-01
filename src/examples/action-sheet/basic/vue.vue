<script setup lang="ts">
import { ref } from 'vue';
import { ActionSheet, Button } from '@monok-ui/sculpted-solid/vue';

const choice = ref('None yet');
const items = [
  { id: 'copy-link', label: 'Copy link' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'delete', label: 'Delete note', destructive: true },
];
</script>

<template>
  <div style="display: grid; gap: 12px; justify-items: start">
    <ActionSheet
      title="Meeting notes"
      description="Choose what to do with this copy."
      :items="items"
      @select="choice = $event"
    >
      <template #trigger><Button variant="surface">Share note</Button></template>
    </ActionSheet>
    <span style="font-size: 13px">Last choice: {{ choice }}</span>
  </div>
</template>
