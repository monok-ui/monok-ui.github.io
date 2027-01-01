<script setup lang="ts">
import { Switch } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: grid; gap: 16px">
    <Switch label="Sync over Wi-Fi" default-checked />
    <Switch label="Sync over mobile data" />
    <Switch label="Managed by your company" default-checked disabled />
  </div>
</template>
