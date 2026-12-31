<template>
  <mk-sheet v-model:open="open" title="Filter tasks">
    <template #trigger><mk-button variant="surface">Filters</mk-button></template>
    <view style="display: grid; gap: 20px; margin-top: 16px">
      <view><mk-select v-model="status" label="Status" :items="statuses" /></view>
      <mk-checkbox v-model="mine" label="Only tasks assigned to me" />
    </view>
    <template #footer><mk-button @press="open = false">Show tasks</mk-button></template>
  </mk-sheet>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
const status = ref('open');
const mine = ref(false);
const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];
</script>
