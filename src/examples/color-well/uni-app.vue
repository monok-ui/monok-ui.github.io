<template>
  <mk-color-well v-model="color" label="Accent color" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const color = ref('#007AFF');
</script>
