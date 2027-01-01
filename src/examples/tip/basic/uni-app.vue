<template>
  <mk-tip
    v-model:open="open"
    title="Filter with one key"
    description="Press slash anywhere on the page to jump to the search field."
    :actions="actions"
  >
    <template #target><mk-button variant="surface">Quick filter</mk-button></template>
    <template #icon><image :src="bolt" style="width: 20px; height: 20px" /></template>
  </mk-tip>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const bolt = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="#7c8493" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2 4 11h5l-1 7 8-9h-5z"/></svg>'
)}`;
const open = ref(false);
const actions = [{ id: 'got-it', label: 'Got it', onSelect: () => (open.value = false) }];
</script>
