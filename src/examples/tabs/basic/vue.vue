<script setup lang="ts">
import { MkTabs } from '@monok-ui/vue';

const items = [
  { value: 'summary', label: 'Summary', content: 'Invoice 1042, due 14 January.' },
  { value: 'items', label: 'Items', content: 'Two workshops at $240.00 each.' },
];
</script>

<template>
  <MkTabs label="Invoice" :items="items" />
</template>
