<script setup lang="ts">
import { MkStepper } from '@monok-ui/vue';

const steps = [
  { id: 'packed', label: 'Packed', description: 'Monday, 9:40' },
  { id: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
  { id: 'delivered', label: 'Delivered', description: 'We send you a message' },
];
</script>

<template>
  <MkStepper aria-label="Delivery" orientation="vertical" :current="1" :steps="steps" />
</template>
