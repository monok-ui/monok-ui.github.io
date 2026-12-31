<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkDropdownMenu, type VueMenuEntry } from '@monok-ui/vue';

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
    <MkDropdownMenu :items="items" @select="last = $event.label">
      <template #trigger><MkButton variant="surface">Project actions</MkButton></template>
    </MkDropdownMenu>
    <span>Last action: {{ last }}</span>
  </div>
</template>
