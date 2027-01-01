<script setup lang="ts">
import { Button, Sheet } from '@monok-ui/sculpted-solid/vue';

const sides = ['start', 'end', 'top', 'bottom'] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <Sheet
      v-for="side in sides"
      :key="side"
      :side="side"
      title="Share this board"
      description="Anyone with the link can view it."
    >
      <template #trigger><Button variant="surface">{{ side }}</Button></template>
      <template #footer="{ close }"><Button @click="close">Copy link</Button></template>
    </Sheet>
  </div>
</template>
