<template>
  <mk-number-input v-model="price" label="Price in euros" :min="0" :step="0.1" :precision="1" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const price = ref(2.5);
</script>
