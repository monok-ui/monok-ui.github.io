<template>
  <mk-tip
    v-model:open="open"
    title="Filter with one key"
    description="Press slash anywhere on the page to jump to the search field."
    :actions="actions"
  >
    <template #target><mk-button variant="surface">Quick filter</mk-button></template>
  </mk-tip>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
const actions = [{ id: 'got-it', label: 'Got it', onSelect: () => (open.value = false) }];
</script>
