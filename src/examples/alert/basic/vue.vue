<script setup lang="ts">
import { Alert, Button } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: grid; gap: 12px">
    <Alert title="Payment failed" tone="danger">
      The bank declined the card that ends in 4242.
      <template #action><Button variant="surface" size="sm">Update card</Button></template>
    </Alert>
    <Alert title="Your trial ends on Friday" tone="warning" />
    <Alert title="Backups run every night at two" />
  </div>
</template>
