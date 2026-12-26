<template>
  <mk-tooltip :content="hint">
    <mk-button variant="surface">Copy</mk-button>
  </mk-tooltip>
</template>

<script setup lang="ts">
const hint = 'Copies the link';
</script>
