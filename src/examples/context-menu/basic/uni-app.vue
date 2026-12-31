<template>
  <mk-context-menu :items="items" @select="run">
    <mk-card title="Budget 2027" description="Press and hold this card">
      Last action: {{ last }}
    </mk-card>
  </mk-context-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const last = ref('nothing yet');
const items = [
  { id: 'open', label: 'Open' },
  { id: 'rename', label: 'Rename' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete', destructive: true },
];
const run = (id: string) => {
  last.value = id;
};
</script>
