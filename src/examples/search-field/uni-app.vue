<template>
  <mk-search-field v-model="query" cancelable placeholder="Search cities" aria-label="Search cities" @submit="search" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const query = ref('');
const search = (text: string) => console.log(text);
</script>
