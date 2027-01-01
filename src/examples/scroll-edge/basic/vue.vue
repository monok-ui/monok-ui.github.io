<script setup lang="ts">
import { ScrollEdge } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div
    role="region"
    aria-label="Notes"
    tabindex="0"
    style="display: flex; flex-direction: column; width: 100%; height: 180px; overflow-y: auto"
  >
    <div style="display: grid; gap: 12px; padding: 16px">
      <p v-for="n in 12" :key="n" style="margin: 0">Note {{ n }}</p>
    </div>
    <ScrollEdge side="top" :size="64" />
  </div>
</template>
