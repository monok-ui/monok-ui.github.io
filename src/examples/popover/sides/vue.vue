<script setup lang="ts">
import { MkButton, MkPopover } from '@monok-ui/vue';

const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <MkPopover v-for="side in sides" :key="side" :side="side" align="center">
      <template #trigger><MkButton variant="surface">{{ side }}</MkButton></template>
      Opens on the {{ side }}, or the opposite side when there is no room.
    </MkPopover>
  </div>
</template>
