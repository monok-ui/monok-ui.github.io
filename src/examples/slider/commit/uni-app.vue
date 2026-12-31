<template>
  <view style="display: grid; gap: 12px">
    <mk-slider
      label="Highest price"
      show-value
      :min="100"
      :max="1000"
      :step="50"
      :default-value="saved"
      @commit="(value: number) => (saved = value)"
    />
    <text role="status">Searching up to ${{ saved }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const saved = ref(300);
</script>
