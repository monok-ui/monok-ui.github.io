<template>
  <mk-toolbar aria-label="Formatting" :items="items" @select="run" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const pressed = ref(['bold']);
const items = computed(() => [
  [
    { id: 'bold', label: 'Bold', pressed: pressed.value.includes('bold') },
    { id: 'italic', label: 'Italic', pressed: pressed.value.includes('italic') },
  ],
  'spacer' as const,
  [{ id: 'share', label: 'Share' }],
]);
const run = (id: string) => {
  if (id === 'share') return;
  pressed.value = pressed.value.includes(id) ? pressed.value.filter((it) => it !== id) : [...pressed.value, id];
};
</script>
