<script setup lang="ts">
import { MkButton, toast } from '@monok-ui/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <MkButton variant="surface" @click="toast.success('Payment received')">Success</MkButton>
    <MkButton
      variant="surface"
      @click="toast.error('Payment failed', { description: 'The card was declined.' })"
    >
      Error
    </MkButton>
    <MkButton variant="surface" @click="toast.info('A new version is ready')">Info</MkButton>
  </div>
</template>
