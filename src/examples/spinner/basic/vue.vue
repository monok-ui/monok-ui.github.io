<script setup lang="ts">
import { MkSpinner } from '@monok-ui/vue';
</script>

<template>
  <div style="display: flex; align-items: center; gap: 20px">
    <MkSpinner size="sm" label="Loading comments" />
    <MkSpinner label="Loading messages" />
    <MkSpinner size="lg" label="Loading the map" />
  </div>
</template>
