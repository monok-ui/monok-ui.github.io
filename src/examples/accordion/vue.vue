<script setup lang="ts">
import { MkAccordion } from '@monok-ui/vue';

const items = [
  { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
  { value: 'returns', title: 'Can I send it back?' },
];
</script>

<template>
  <MkAccordion :items="items" :default-value="['shipping']" :heading-level="2">
    <template #returns>Yes, for 30 days. <a href="/returns">Print a label</a></template>
  </MkAccordion>
</template>
