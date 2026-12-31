<template>
  <mk-stepper label="Delivery" orientation="vertical" :current="1" :steps="steps" />
</template>

<script setup lang="ts">
const steps = [
  { value: 'packed', label: 'Packed', description: 'Monday, 9:40' },
  { value: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
  { value: 'delivered', label: 'Delivered', description: 'We send you a message' },
];
</script>
