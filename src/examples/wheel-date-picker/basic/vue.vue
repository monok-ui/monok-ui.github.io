<script setup lang="ts">
import { ref } from 'vue';
import { WheelDatePicker } from '@monok-ui/sculpted-solid/vue';

const value = ref('2027-01-15');
</script>

<template>
  <WheelDatePicker v-model="value" aria-label="Arrival date" mode="date" />
</template>
