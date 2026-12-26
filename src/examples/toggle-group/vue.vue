<script setup lang="ts">
import { ref } from 'vue';
import { MkToggleGroup } from '@monok-ui/vue';

const view = ref(['board']);
const views = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
];
</script>

<template>
  <MkToggleGroup v-model="view" label="View" required :items="views" />
</template>
