<script setup lang="ts">
import { MkScrollEdge } from '@monok-ui/vue';
</script>

<template>
  <div role="region" aria-label="Notes" tabindex="0" style="display: flex; flex-direction: column; height: 180px; overflow-y: auto">
    <p v-for="n in 12" :key="n">Note {{ n }}</p>
    <MkScrollEdge side="top" :size="64" />
  </div>
</template>
