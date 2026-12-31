<template>
  <mk-provider>
    <view
      style="display: grid; gap: 16px; box-sizing: border-box; width: 288px; padding: 24px; border-radius: 16px; background: white; color: black"
    >
      <view><mk-select v-model="size" label="Coffee" :items="sizes" /></view>
      <mk-button @press="orders += 1">Order {{ size }}</mk-button>
      <text role="status">Orders: {{ orders }}</text>
    </view>
  </mk-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];
const size = ref('small');
const orders = ref(0);
</script>
