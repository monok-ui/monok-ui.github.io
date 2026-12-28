<script setup lang="ts">
import { ref } from 'vue';
import { MkWheelPicker, type WheelColumn, type WheelValue } from '@monok-ui/vue';

const columns: WheelColumn[] = [
  {
    id: 'hours',
    label: 'Hours',
    suffix: 'h',
    items: Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: String(i) })),
  },
  {
    id: 'minutes',
    label: 'Minutes',
    suffix: 'm',
    items: ['0', '15', '30', '45'].map((v) => ({ value: v, label: v.padStart(2, '0') })),
  },
];
const value = ref<WheelValue>({ hours: '1', minutes: '30' });
</script>

<template>
  <MkWheelPicker v-model="value" aria-label="Duration" :columns="columns" />
</template>
