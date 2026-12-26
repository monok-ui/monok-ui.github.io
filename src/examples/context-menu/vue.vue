<script setup lang="ts">
import { MkCard, MkContextMenu, type VueMenuEntry } from '@monok-ui/vue';

const items: VueMenuEntry[] = [
  { id: 'open', label: 'Open' },
  { id: 'rename', label: 'Rename', shortcut: 'F2' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete', destructive: true },
];
const run = (item: { id: string }) => console.log(item.id);
</script>

<template>
  <MkContextMenu :items="items" @select="run">
    <MkCard title="Budget 2027">Right-click this card.</MkCard>
  </MkContextMenu>
</template>
