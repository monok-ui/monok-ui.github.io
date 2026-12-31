<template>
  <view style="display: grid; gap: 12px; justify-items: center; width: 100%">
    <text>Slide {{ page + 1 }}: {{ slides[page] }}</text>
    <mk-page-control v-model:page="page" aria-label="Onboarding slides" :count="slides.length" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const slides = ['Welcome', 'Sync across devices', 'Keyboard shortcuts', 'Offline mode', 'Ready'];
const page = ref(0);
</script>
