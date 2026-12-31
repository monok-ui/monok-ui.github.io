<script setup lang="ts">
import { MkInput } from '@monok-ui/vue';
</script>

<template>
  <MkInput
    label="Work email"
    type="email"
    name="email"
    autocomplete="email"
    placeholder="you@company.com"
    description="Used for receipts only."
  />
</template>
