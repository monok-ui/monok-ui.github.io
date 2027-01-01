<script setup lang="ts">
import { ref } from 'vue';
import { Button, Tip } from '@monok-ui/sculpted-solid/vue';

const open = ref(false);
const actions = [{ id: 'got-it', label: 'Got it', onSelect: () => (open.value = false) }];
</script>

<template>
  <Tip
    v-model:open="open"
    title="Filter with one key"
    description="Press slash anywhere on the page to jump to the search field."
    :actions="actions"
  >
    <template #target><Button variant="surface">Quick filter</Button></template>
    <template #icon>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 2 4 11h5l-1 7 8-9h-5z" />
      </svg>
    </template>
  </Tip>
</template>
