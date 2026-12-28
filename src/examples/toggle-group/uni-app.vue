<template>
  <mk-toggle-group v-model="view" label="View" required :items="views" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const view = ref(['board']);
const views = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'calendar', label: 'Calendar' },
];
</script>
