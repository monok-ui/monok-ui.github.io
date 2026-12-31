<script setup lang="ts">
import { MkAlert, MkButton } from '@monok-ui/vue';
</script>

<template>
  <div style="display: grid; gap: 12px">
    <MkAlert title="Payment failed" tone="danger">
      The bank declined the card that ends in 4242.
      <template #action><MkButton variant="surface" size="sm">Update card</MkButton></template>
    </MkAlert>
    <MkAlert title="Your trial ends on Friday" tone="warning" />
    <MkAlert title="Backups run every night at two" />
  </div>
</template>
