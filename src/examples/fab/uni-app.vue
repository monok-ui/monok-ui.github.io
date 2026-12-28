<template>
  <mk-fab label="Create" :items="items" @select="run" />
</template>

<script setup lang="ts">
const items = [
  { id: 'note', label: 'Note' },
  { id: 'photo', label: 'Photo' },
];
const run = (id: string) => console.log(id);
</script>
