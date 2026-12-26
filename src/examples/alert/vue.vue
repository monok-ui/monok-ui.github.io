<script setup lang="ts">
import { MkAlert, MkButton } from '@monok-ui/vue';
</script>

<template>
  <MkAlert title="Payment failed" tone="danger">
    The bank declined the card that ends in 4242.
    <template #action><MkButton variant="surface" size="sm">Update card</MkButton></template>
  </MkAlert>
</template>
