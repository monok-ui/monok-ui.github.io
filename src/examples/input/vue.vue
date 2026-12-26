<script setup lang="ts">
import { ref } from 'vue';
import { MkInput } from '@monok-ui/vue';

const email = ref('');
</script>

<template>
  <MkInput
    v-model="email"
    label="Work email"
    type="email"
    placeholder="you@company.com"
    description="Used for receipts only."
  />
</template>
