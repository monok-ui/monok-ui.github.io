<script setup lang="ts">
import { ref } from 'vue';
import { MkCard, MkContextMenu, type VueMenuEntry } from '@monok-ui/vue';

const last = ref('nothing yet');
const items: VueMenuEntry[] = [
  { id: 'open', label: 'Open' },
  { id: 'rename', label: 'Rename', shortcut: 'F2' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete', destructive: true },
];
</script>

<template>
  <MkContextMenu :items="items" @select="last = $event.label">
    <MkCard title="Budget 2027" description="Right-click this card" :heading-level="2">
      Last action: {{ last }}
    </MkCard>
  </MkContextMenu>
</template>
