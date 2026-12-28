<script setup lang="ts">
import { computed, ref } from 'vue';
import { MkToolbar, type VueToolbarEntry } from '@monok-ui/vue';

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
  <MkToolbar aria-label="Formatting" :items="items" />
</template>
