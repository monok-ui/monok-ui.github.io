<template>
  <mk-chip
    v-if="shown"
    label="Design"
    :selected="selected"
    :on-selected-change="(next: boolean) => (selected = next)"
    :on-remove="() => (shown = false)"
  >
    Design
  </mk-chip>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const selected = ref(true);
const shown = ref(true);
</script>
