<script setup lang="ts">
import { ref } from 'vue';
import { Button, DropdownMenu, type VueMenuEntry } from '@monok-ui/sculpted-solid/vue';

const last = ref('nothing yet');
const items: VueMenuEntry[] = [
  { id: 'rename', label: 'Rename', shortcut: 'F2' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'transfer', label: 'Transfer ownership', disabled: true },
  { type: 'separator' },
  { id: 'delete', label: 'Delete project', destructive: true },
];
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: center">
    <DropdownMenu :items="items" @select="last = $event.label">
      <template #trigger><Button variant="surface">Project actions</Button></template>
    </DropdownMenu>
    <span>Last action: {{ last }}</span>
  </div>
</template>
