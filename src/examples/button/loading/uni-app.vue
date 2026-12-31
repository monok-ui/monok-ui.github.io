<template>
  <view style="display: grid; gap: 16px; justify-items: start">
    <mk-switch v-model="loading" label="Loading" />
    <view style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-button :loading="loading">Export</mk-button>
      <mk-button :loading="loading" loading-label="Exporting" variant="surface">Export</mk-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(true);
</script>
