<script setup lang="ts">
import { MkButton } from '@monok-ui/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <MkButton>Publish</MkButton>
    <MkButton variant="ink">Invite</MkButton>
    <MkButton variant="surface">Preview</MkButton>
    <MkButton variant="ghost">Discard</MkButton>
    <MkButton variant="danger">Delete</MkButton>
  </div>
</template>
