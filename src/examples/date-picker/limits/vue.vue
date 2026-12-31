<script setup lang="ts">
import { MkDatePicker } from '@monok-ui/vue';

const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00Z`).getUTCDay());
</script>

<template>
  <MkDatePicker
    label="Delivery"
    placeholder="Choose a weekday"
    min="2027-01-04"
    max="2027-02-26"
    :is-date-disabled="isWeekend"
  />
</template>
