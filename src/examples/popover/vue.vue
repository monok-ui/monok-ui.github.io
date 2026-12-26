<script setup lang="ts">
import { MkButton, MkPopover } from '@monok-ui/vue';
</script>

<template>
  <MkPopover>
    <template #trigger><MkButton variant="surface">Details</MkButton></template>
    <template #default="{ close }">
      <p>Created on 26 December by Dana.</p>
      <MkButton size="sm" @click="close">Got it</MkButton>
    </template>
  </MkPopover>
</template>
