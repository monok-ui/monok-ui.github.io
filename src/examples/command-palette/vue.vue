<script setup lang="ts">
import { MkButton, MkCommandPalette, type VueCommandItem } from '@monok-ui/vue';

const commands: VueCommandItem[] = [
  { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
  { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
];
const run = (command: { id: string }) => console.log(command.id);
</script>

<template>
  <MkCommandPalette :items="commands" hotkey="Mod+K" @select="run">
    <template #trigger><MkButton variant="surface">Find a command</MkButton></template>
  </MkCommandPalette>
</template>
