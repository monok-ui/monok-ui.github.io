<script setup lang="ts">
import { computed, ref } from 'vue';
import { Input } from '@monok-ui/sculpted-solid/vue';

const name = ref('my project');
const error = computed(() =>
  /^[a-z0-9-]+$/.test(name.value) ? '' : 'Use lowercase letters, numbers and dashes'
);
</script>

<template>
  <Input v-model="name" label="Project name" :error="error" />
</template>
