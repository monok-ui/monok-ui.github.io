<template>
  <mk-slider v-model="volume" label="Volume" show-value :step="5" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const volume = ref(40);
</script>
