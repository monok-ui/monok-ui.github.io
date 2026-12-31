<script setup lang="ts">
import { ref } from 'vue';
import { MkRadioGroup } from '@monok-ui/vue';

const plan = ref('free');
const plans = [
  { value: 'free', label: 'Free', description: 'One project' },
  { value: 'team', label: 'Team', description: 'Up to ten people' },
  { value: 'company', label: 'Company', description: 'Ask us first', disabled: true },
];
</script>

<template>
  <MkRadioGroup v-model="plan" label="Plan" :items="plans" />
</template>
