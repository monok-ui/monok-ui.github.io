<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkTip } from '@monok-ui/vue';

const open = ref(false);
const actions = [{ id: 'got-it', label: 'Got it', onSelect: () => (open.value = false) }];
</script>

<template>
  <MkTip
    v-model:open="open"
    title="Filter with one key"
    description="Press slash anywhere on the page to jump to the search field."
    :actions="actions"
  >
    <template #target><MkButton variant="surface">Quick filter</MkButton></template>
  </MkTip>
</template>
