<script setup lang="ts">
import { ref } from 'vue';
import { MkStepper } from '@monok-ui/vue';

const current = ref(1);
const steps = [
  { id: 'cart', label: 'Cart' },
  { id: 'address', label: 'Address' },
  { id: 'payment', label: 'Payment' },
];
</script>

<template>
  <MkStepper :steps="steps" :current="current" @step-click="current = $event" />
</template>
