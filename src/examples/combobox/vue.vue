<script setup lang="ts">
import { ref } from 'vue';
import { MkCombobox } from '@monok-ui/vue';

const country = ref('');
const countries = [
  { value: 'br', label: 'Brazil', keywords: ['Brasil'] },
  { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
  { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
];
</script>

<template>
  <MkCombobox v-model="country" label="Country" placeholder="Type to search" :items="countries" />
</template>
