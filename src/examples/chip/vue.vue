<script setup lang="ts">
import { ref } from 'vue';
import { MkChip } from '@monok-ui/vue';

const selected = ref(true);
const shown = ref(true);
</script>

<template>
  <MkChip
    v-if="shown"
    label="Design"
    :selected="selected"
    :on-selected-change="(next) => (selected = next)"
    :on-remove="() => (shown = false)"
  >
    Design
  </MkChip>
</template>
