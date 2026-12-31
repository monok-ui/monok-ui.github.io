<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkCommandPalette } from '@monok-ui/vue';

const commands = [
  { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
  { id: 'new-project', label: 'New project', group: 'Create' },
  { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
  { id: 'calendar', label: 'Go to calendar', group: 'Go to' },
  { id: 'theme', label: 'Change theme', group: 'Settings', keywords: ['dark', 'light'] },
];
const last = ref('nothing yet');
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: center">
    <MkCommandPalette :items="commands" hotkey="Mod+K" @select="last = $event.label">
      <template #trigger><MkButton variant="surface">Find a command</MkButton></template>
    </MkCommandPalette>
    <span>Last command: {{ last }}</span>
  </div>
</template>
