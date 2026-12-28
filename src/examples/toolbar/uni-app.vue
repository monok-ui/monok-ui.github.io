<template>
  <mk-toolbar aria-label="Formatting" :items="items" @select="run" />
</template>

<script setup lang="ts">
const items = [
  [
    { id: 'bold', label: 'Bold', pressed: true },
    { id: 'italic', label: 'Italic', pressed: false },
  ],
  'spacer',
  [{ id: 'share', label: 'Share' }],
];
const run = (id: string) => console.log(id);
</script>
