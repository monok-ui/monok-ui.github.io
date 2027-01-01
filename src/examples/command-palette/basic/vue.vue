<script setup lang="ts">
import { ref } from 'vue';
import { Button, CommandPalette } from '@monok-ui/sculpted-solid/vue';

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
    <CommandPalette :items="commands" hotkey="Mod+K" @select="last = $event.label">
      <template #trigger><Button variant="surface">Find a command</Button></template>
    </CommandPalette>
    <span>Last command: {{ last }}</span>
  </div>
</template>
