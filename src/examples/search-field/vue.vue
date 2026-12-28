<script setup lang="ts">
import { ref } from 'vue';
import { MkSearchField } from '@monok-ui/vue';

const query = ref('');
const search = (text: string) => console.log(text);
</script>

<template>
  <MkSearchField v-model="query" cancelable placeholder="Search cities" aria-label="Search cities" @submit="search" />
</template>
