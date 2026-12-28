<script setup lang="ts">
import { ref } from 'vue';
import { MkPageControl } from '@monok-ui/vue';

const page = ref(0);
</script>

<template>
  <MkPageControl v-model:page="page" aria-label="Onboarding slides" :count="5" />
</template>
