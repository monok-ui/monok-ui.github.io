<template>
  <mk-accordion :items="items" :default-value="['shipping']" />
</template>

<script setup lang="ts">
const items = [
  { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
  { value: 'returns', title: 'Can I send it back?', content: 'Yes, for 30 days. The label is in the box.' },
  { value: 'warranty', title: 'How long is the warranty?', content: 'Two years, from the day it arrives.' },
];
</script>
