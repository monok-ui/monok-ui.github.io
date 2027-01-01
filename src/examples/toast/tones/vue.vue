<script setup lang="ts">
import { Button, toast } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 12px">
    <Button variant="surface" @click="toast.success('Payment received')">Success</Button>
    <Button
      variant="surface"
      @click="toast.error('Payment failed', { description: 'The card was declined.' })"
    >
      Error
    </Button>
    <Button variant="surface" @click="toast.info('A new version is ready')">Info</Button>
  </div>
</template>
