<script setup lang="ts">
import { Stepper } from '@monok-ui/sculpted-solid/vue';

const steps = [
  { id: 'packed', label: 'Packed', description: 'Monday, 9:40' },
  { id: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
  { id: 'delivered', label: 'Delivered', description: 'We send you a message' },
];
</script>

<template>
  <Stepper aria-label="Delivery" orientation="vertical" :current="1" :steps="steps" />
</template>
