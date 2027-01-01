<script setup lang="ts">
import { Spinner } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: flex; align-items: center; gap: 20px">
    <Spinner size="sm" label="Loading comments" />
    <Spinner label="Loading messages" />
    <Spinner size="lg" label="Loading the map" />
  </div>
</template>
