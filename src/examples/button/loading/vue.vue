<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkSwitch } from '@monok-ui/vue';

const loading = ref(true);
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: start">
    <MkSwitch v-model="loading" label="Loading" />
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <MkButton :loading="loading">Export</MkButton>
      <MkButton :loading="loading" loading-label="Exporting" variant="surface">Export</MkButton>
    </div>
  </div>
</template>
