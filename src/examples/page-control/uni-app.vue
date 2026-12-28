<template>
  <mk-page-control v-model:page="page" aria-label="Onboarding slides" :count="5" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const page = ref(0);
</script>
