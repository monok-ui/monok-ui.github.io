<template>
  <mk-stepper :steps="steps" :current="current" interactive @select="(index) => (current = index)" />
  <mk-button variant="surface" @press="next">
    {{ current === steps.length ? 'Start again' : 'Next step' }}
  </mk-button>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const steps = [
  { value: 'cart', label: 'Cart' },
  { value: 'address', label: 'Address' },
  { value: 'payment', label: 'Payment' },
];
const current = ref(1);
const next = () => {
  current.value = (current.value + 1) % (steps.length + 1);
};
</script>
