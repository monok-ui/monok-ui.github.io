<script setup lang="ts">
import { Button } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <Button>Publish</Button>
    <Button variant="ink">Invite</Button>
    <Button variant="surface">Preview</Button>
    <Button variant="ghost">Discard</Button>
    <Button variant="danger">Delete</Button>
  </div>
</template>
