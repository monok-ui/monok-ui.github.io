<script setup lang="ts">
import { ref } from 'vue';
import { PageControl } from '@monok-ui/sculpted-solid/vue';

const slides = ['Welcome', 'Sync across devices', 'Keyboard shortcuts', 'Offline mode', 'Ready'];
const page = ref(0);
</script>

<template>
  <div style="display: grid; gap: 12px; justify-items: center; width: 100%">
    <p style="margin: 0">Slide {{ page + 1 }}: {{ slides[page] }}</p>
    <PageControl v-model:page="page" aria-label="Onboarding slides" :count="slides.length" />
  </div>
</template>
