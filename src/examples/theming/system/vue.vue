<script setup lang="ts">
import { Theme } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <Theme preset="matte" mode="system">
    <slot />
  </Theme>
</template>
