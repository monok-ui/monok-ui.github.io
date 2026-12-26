<template>
  <mk-dropdown-menu label="Project" :items="items" @select="run">
    <template #trigger><mk-button variant="surface">Project actions</mk-button></template>
  </mk-dropdown-menu>
</template>

<script setup lang="ts">
const items = [
  { id: 'rename', label: 'Rename' },
  { type: 'separator' },
  { id: 'delete', label: 'Delete project', destructive: true },
];
const run = (id: string) => console.log(id);
</script>
