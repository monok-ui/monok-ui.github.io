<script setup lang="ts">
import { ref } from 'vue';
import { MkColorWell } from '@monok-ui/vue';

const color = ref('#007AFF');
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <MkColorWell v-model="color" label="Accent color" />
    <span style="font-size: 13px">Accent: {{ color }}</span>
  </div>
</template>
