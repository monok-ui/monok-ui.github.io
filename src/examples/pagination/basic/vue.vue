<script setup lang="ts">
import { ref } from 'vue';
import { MkPagination } from '@monok-ui/vue';

const page = ref(2);
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: center">
    <span>Orders {{ (page - 1) * 20 + 1 }} to {{ Math.min(page * 20, 236) }} of 236</span>
    <MkPagination v-model:page="page" :total-items="236" :page-size="20" />
  </div>
</template>
