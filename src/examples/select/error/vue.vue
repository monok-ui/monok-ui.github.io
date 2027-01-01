<script setup lang="ts">
import { ref } from 'vue';
import { Button, Select } from '@monok-ui/sculpted-solid/vue';

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];
const plan = ref('');
const error = ref('');
const submit = () => {
  error.value = plan.value ? '' : 'Choose how you want to pay';
};
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: start">
    <Select
      v-model="plan"
      style="width: 100%"
      label="Billing"
      placeholder="Choose a plan"
      :items="plans"
      :error="error"
      @change="error = ''"
    />
    <Button @click="submit">Continue</Button>
  </div>
</template>
