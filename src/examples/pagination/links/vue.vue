<script setup lang="ts">
import { MkPagination } from '@monok-ui/vue';

const getHref = (page: number) => `?page=${page}`;
</script>

<template>
  <MkPagination aria-label="Articles" :total-items="48" :get-href="getHref" />
</template>
