<template>
  <mk-combobox v-model="country" label="Country" :items="countries" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const country = ref('');
const countries = [
  { value: 'br', label: 'Brazil', keywords: ['Brasil'] },
  { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
  { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
];
</script>
