<script setup lang="ts">
import { ref } from 'vue';
import { MkCombobox } from '@monok-ui/vue';

const country = ref('');
const countries = [
  { value: 'br', label: 'Brazil', keywords: ['Brasil'] },
  { value: 'ca', label: 'Canada' },
  { value: 'cn', label: 'China', keywords: ['中国', 'zhongguo'] },
  { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
  { value: 'in', label: 'India', keywords: ['Bharat'] },
  { value: 'jp', label: 'Japan', keywords: ['日本', 'Nippon'] },
  { value: 'mx', label: 'Mexico', keywords: ['México'] },
  { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
  { value: 'ch', label: 'Switzerland', keywords: ['Schweiz', 'Suisse'] },
];
</script>

<template>
  <MkCombobox
    v-model="country"
    label="Country"
    placeholder="Type to search"
    description="Local names work too: try Holland."
    :items="countries"
  />
</template>
