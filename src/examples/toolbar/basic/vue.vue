<script setup lang="ts">
import { computed, ref } from 'vue';
import { Toolbar, type VueToolbarEntry } from '@monok-ui/sculpted-solid/vue';

const bold = ref(true);
const italic = ref(false);
const items = computed<VueToolbarEntry[]>(() => [
  [
    { id: 'bold', label: 'Bold', pressed: bold.value, onSelect: () => (bold.value = !bold.value) },
    { id: 'italic', label: 'Italic', pressed: italic.value, onSelect: () => (italic.value = !italic.value) },
  ],
  'spacer',
  [{ id: 'share', label: 'Share' }],
]);
</script>

<template>
  <Toolbar aria-label="Formatting" :items="items" />
</template>
