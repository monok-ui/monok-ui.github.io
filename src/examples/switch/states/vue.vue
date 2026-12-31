<script setup lang="ts">
import { MkSwitch } from '@monok-ui/vue';
</script>

<template>
  <div style="display: grid; gap: 16px">
    <MkSwitch label="Sync over Wi-Fi" default-checked />
    <MkSwitch label="Sync over mobile data" />
    <MkSwitch label="Managed by your company" default-checked disabled />
  </div>
</template>
