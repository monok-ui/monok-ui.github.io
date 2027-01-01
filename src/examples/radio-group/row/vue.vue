<script setup lang="ts">
import { RadioGroup } from '@monok-ui/sculpted-solid/vue';

const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];
</script>

<template>
  <RadioGroup label="Size" orientation="horizontal" :items="sizes" default-value="m" />
</template>
