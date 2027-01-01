<script setup lang="ts">
import { ref } from 'vue';
import { Button, Select } from '@monok-ui/sculpted-solid/vue';
import '@monok-ui/sculpted-solid/styles.css';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];
const size = ref('small');
const orders = ref(0);
</script>

<template>
  <div style="display: grid; gap: 16px; width: 240px">
    <Select v-model="size" label="Coffee" :items="sizes" />
    <Button @click="orders += 1">Order {{ size }}</Button>
    <span role="status">Orders: {{ orders }}</span>
  </div>
</template>
