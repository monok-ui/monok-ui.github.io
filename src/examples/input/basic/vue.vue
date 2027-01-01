<script setup lang="ts">
import { Input } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <Input
    label="Work email"
    type="email"
    name="email"
    autocomplete="email"
    placeholder="you@company.com"
    description="Used for receipts only."
  />
</template>
