<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkSelect, MonokProvider } from '@monok-ui/vue';
import '@monok-ui/vue/styles.css';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];
const size = ref('small');
const orders = ref(0);
</script>

<template>
  <MonokProvider style="background: white; color: black; padding: 24px; border-radius: 16px">
    <div style="display: grid; gap: 16px; width: 240px">
      <MkSelect v-model="size" label="Coffee" :items="sizes" />
      <MkButton @click="orders += 1">Order {{ size }}</MkButton>
      <span role="status">Orders: {{ orders }}</span>
    </div>
  </MonokProvider>
</template>
