<template>
  <view style="display: grid; gap: 16px; justify-items: start">
    <view style="width: 100%">
      <mk-select v-model="plan" label="Billing" placeholder="Choose a plan" :items="plans" :error="error" />
    </view>
    <mk-button @press="submit">Continue</mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];
const plan = ref('');
const error = ref('');
watch(plan, () => {
  error.value = '';
});
const submit = () => {
  error.value = plan.value ? '' : 'Choose how you want to pay';
};
</script>
