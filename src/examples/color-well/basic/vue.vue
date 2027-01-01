<script setup lang="ts">
import { ref } from 'vue';
import { ColorWell } from '@monok-ui/sculpted-solid/vue';

const color = ref('#007AFF');
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <ColorWell v-model="color" label="Accent color" />
    <span style="font-size: 13px">Accent: {{ color }}</span>
  </div>
</template>
