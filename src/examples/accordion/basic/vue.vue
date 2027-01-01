<script setup lang="ts">
import { Accordion } from '@monok-ui/sculpted-solid/vue';

const items = [
  { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
  { value: 'returns', title: 'Can I send it back?', content: 'Yes, for 30 days. The label is in the box.' },
  { value: 'warranty', title: 'How long is the warranty?', content: 'Two years, from the day it arrives.' },
];
</script>

<template>
  <Accordion :items="items" :default-value="['shipping']" :heading-level="2" />
</template>
