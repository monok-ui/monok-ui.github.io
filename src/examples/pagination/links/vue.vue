<script setup lang="ts">
import { Pagination } from '@monok-ui/sculpted-solid/vue';

const getHref = (page: number) => `?page=${page}`;
</script>

<template>
  <Pagination aria-label="Articles" :total-items="48" :get-href="getHref" />
</template>
