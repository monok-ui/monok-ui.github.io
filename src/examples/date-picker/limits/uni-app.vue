<template>
  <mk-date-picker
    v-model="day"
    label="Delivery"
    placeholder="Choose a weekday"
    min="2027-01-04"
    max="2027-02-26"
    :is-date-disabled="isWeekend"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const day = ref<string | null>(null);
const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00Z`).getUTCDay());
</script>
