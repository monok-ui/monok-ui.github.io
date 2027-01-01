<script setup lang="ts">
import { ref } from 'vue';
import { ReorderList } from '@monok-ui/sculpted-solid/vue';

const items = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];
const order = ref(items.map((item) => item.id));
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%">
    <ReorderList aria-label="Morning routine" :items="items" @reorder="order = $event" />
    <p style="margin: 0">Order: {{ order.join(' → ') }}</p>
  </div>
</template>
