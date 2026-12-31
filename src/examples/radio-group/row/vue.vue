<script setup lang="ts">
import { MkRadioGroup } from '@monok-ui/vue';

const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];
</script>

<template>
  <MkRadioGroup label="Size" orientation="horizontal" :items="sizes" default-value="m" />
</template>
