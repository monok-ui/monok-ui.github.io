<script setup lang="ts">
import { ref } from 'vue';
import { MkColorWell } from '@monok-ui/vue';

const color = ref('#007AFF');
</script>

<template>
  <MkColorWell v-model="color" label="Accent color" />
</template>
