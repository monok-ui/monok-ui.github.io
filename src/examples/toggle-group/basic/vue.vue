<script setup lang="ts">
import { ref } from 'vue';
import { ToggleGroup } from '@monok-ui/sculpted-solid/vue';

const view = ref(['board']);
const views = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
];
</script>

<template>
  <ToggleGroup v-model="view" label="View" required :items="views" />
</template>
