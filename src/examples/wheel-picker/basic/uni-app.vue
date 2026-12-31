<template>
  <view style="display: grid; gap: 10px; width: 100%; max-width: 280px">
    <mk-wheel-picker v-model="value" aria-label="Duration" :columns="columns" />
    <text style="font-size: 13px">Selected: {{ value.hours }}h {{ value.minutes }}m</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const columns = [
  {
    id: 'hours',
    label: 'Hours',
    items: Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: String(i) })),
  },
  {
    id: 'minutes',
    label: 'Minutes',
    items: ['0', '15', '30', '45'].map((v) => ({ value: v, label: v.padStart(2, '0') })),
  },
];
const value = ref({ hours: '1', minutes: '30' });
</script>
