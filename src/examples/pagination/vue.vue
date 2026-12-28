<script setup lang="ts">
import { ref } from 'vue';
import { MkPagination } from '@monok-ui/vue';

const page = ref(2);
</script>

<template>
  <MkPagination v-model:page="page" :total-items="236" :page-size="20" />
</template>
