<template>
  <mk-wheel-picker v-model="value" aria-label="Duration" :columns="columns" />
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
