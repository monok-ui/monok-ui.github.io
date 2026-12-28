<script setup lang="ts">
import { ref } from 'vue';
import { MkReorderList, type VueReorderListItem } from '@monok-ui/vue';

const items: VueReorderListItem[] = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];
const order = ref(items.map((item) => item.id));
</script>

<template>
  <MkReorderList aria-label="Morning routine" :items="items" @reorder="order = $event" />
</template>
