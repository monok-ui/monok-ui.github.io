<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <mk-reorder-list aria-label="Morning routine" :items="items" @reorder="onReorder" />
    <text>Order: {{ order.join(' → ') }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const items = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];
const order = ref(items.map((item) => item.id));
const onReorder = (ids: string[]) => {
  order.value = ids;
};
</script>
