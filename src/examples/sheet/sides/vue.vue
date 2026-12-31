<script setup lang="ts">
import { MkButton, MkSheet } from '@monok-ui/vue';

const sides = ['start', 'end', 'top', 'bottom'] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <MkSheet
      v-for="side in sides"
      :key="side"
      :side="side"
      title="Share this board"
      description="Anyone with the link can view it."
    >
      <template #trigger><MkButton variant="surface">{{ side }}</MkButton></template>
      <template #footer="{ close }"><MkButton @click="close">Copy link</MkButton></template>
    </MkSheet>
  </div>
</template>
