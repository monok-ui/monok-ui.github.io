<template>
  <mk-tabs label="Invoice" :items="items" />
</template>

<script setup lang="ts">
const items = [
  { value: 'summary', label: 'Summary', content: 'Invoice 1042, due 14 January.' },
  { value: 'items', label: 'Items', content: 'Two workshops at $240.00 each.' },
];
</script>
