<script setup lang="ts">
import { ref } from 'vue';
import { Card, ContextMenu, type VueMenuEntry } from '@monok-ui/sculpted-solid/vue';

const last = ref('nothing yet');
const items: VueMenuEntry[] = [
  { id: 'open', label: 'Open' },
  { id: 'rename', label: 'Rename', shortcut: 'F2' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete', destructive: true },
];
</script>

<template>
  <ContextMenu :items="items" @select="last = $event.label">
    <Card title="Budget 2027" description="Right-click this card" :heading-level="2">
      Last action: {{ last }}
    </Card>
  </ContextMenu>
</template>
