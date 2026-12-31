<template>
  <mk-input v-model="name" label="Project name" :error="error" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const name = ref('my project');
const error = computed(() =>
  /^[a-z0-9-]+$/.test(name.value) ? '' : 'Use lowercase letters, numbers and dashes'
);
</script>
