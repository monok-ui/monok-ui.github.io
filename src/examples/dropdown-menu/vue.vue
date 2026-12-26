<script setup lang="ts">
import { MkButton, MkDropdownMenu, type VueMenuEntry } from '@monok-ui/vue';

const items: VueMenuEntry[] = [
  { id: 'rename', label: 'Rename' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete project', destructive: true },
];
const run = (id: string) => console.log(id);
</script>

<template>
  <MkDropdownMenu :items="items" @select="run($event.id)">
    <template #trigger><MkButton variant="surface">Project actions</MkButton></template>
  </MkDropdownMenu>
</template>
