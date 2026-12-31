<template>
  <view style="display: grid; gap: 24px; justify-items: start; width: 100%">
    <mk-stepper
      :steps="steps"
      :current="current"
      interactive
      style="width: 100%"
      @select="(index: number) => (current = index)"
    />
    <mk-button variant="surface" @press="next">
      {{ current === steps.length ? 'Start again' : 'Next step' }}
    </mk-button>
  </view>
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
