<script setup lang="ts">
import { ref } from 'vue';
import { WheelDatePicker } from '@monok-ui/sculpted-solid/vue';

const value = ref('09:30');
</script>

<template>
  <div style="display: grid; gap: 10px; max-width: 260px; width: 100%">
    <WheelDatePicker v-model="value" aria-label="Reminder time" mode="time" :minute-step="5" />
    <span style="font-size: 13px">Value: {{ value }}</span>
  </div>
</template>
