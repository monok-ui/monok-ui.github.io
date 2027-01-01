<script setup lang="ts">
import { ref } from 'vue';
import { Button, Switch } from '@monok-ui/sculpted-solid/vue';

const loading = ref(true);
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: start">
    <Switch v-model="loading" label="Loading" />
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <Button :loading="loading">Export</Button>
      <Button :loading="loading" loading-label="Exporting" variant="surface">Export</Button>
    </div>
  </div>
</template>
