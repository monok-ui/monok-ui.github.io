<script setup lang="ts">
import { MonokProvider } from '@monok-ui/vue';
</script>

<template>
  <MonokProvider preset="matte" mode="system">
    <slot />
  </MonokProvider>
</template>
