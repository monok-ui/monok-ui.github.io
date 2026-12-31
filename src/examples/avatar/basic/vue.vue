<script setup lang="ts">
import { MkAvatar } from '@monok-ui/vue';
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <MkAvatar name="Ada Lovelace" size="sm" />
    <MkAvatar name="Grace Hopper" src="/avatar.svg" />
    <MkAvatar name="Alan Turing" size="lg" />
  </div>
</template>
