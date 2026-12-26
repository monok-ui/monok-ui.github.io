<template>
  <mk-popover :label="label">
    <template #trigger><mk-button variant="surface">{{ label }}</mk-button></template>
    <text>Created on 26 December by Dana.</text>
  </mk-popover>
</template>

<script setup lang="ts">
const label = 'Details';
</script>
