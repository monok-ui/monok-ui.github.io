<script setup lang="ts">
import { Button, Popover } from '@monok-ui/sculpted-solid/vue';

const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <Popover v-for="side in sides" :key="side" :side="side" align="center">
      <template #trigger><Button variant="surface">{{ side }}</Button></template>
      Opens on the {{ side }}, or the opposite side when there is no room.
    </Popover>
  </div>
</template>
