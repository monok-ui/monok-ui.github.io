<template>
  <mk-input
    v-model="email"
    label="Work email"
    placeholder="you@company.com"
    description="Used for receipts only."
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
</script>
