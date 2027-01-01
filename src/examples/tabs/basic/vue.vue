<script setup lang="ts">
import { Tabs } from '@monok-ui/sculpted-solid/vue';

const items = [
  { value: 'summary', label: 'Summary', content: 'Invoice 1042, due 14 January.' },
  { value: 'items', label: 'Items', content: 'Two workshops at $240.00 each.' },
];
</script>

<template>
  <Tabs label="Invoice" :items="items" />
</template>
