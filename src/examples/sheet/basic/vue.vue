<script setup lang="ts">
import { Button, Checkbox, Select, Sheet } from '@monok-ui/sculpted-solid/vue';

const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];
</script>

<template>
  <Sheet title="Filter tasks">
    <template #trigger><Button variant="surface">Filters</Button></template>
    <div style="display: grid; gap: 20px; margin-block-start: 16px">
      <Select label="Status" :items="statuses" default-value="open" />
      <Checkbox label="Only tasks assigned to me" />
    </div>
    <template #footer="{ close }"><Button @click="close">Show tasks</Button></template>
  </Sheet>
</template>
