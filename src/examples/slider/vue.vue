<script setup lang="ts">
import { ref } from 'vue';
import { MkSlider } from '@monok-ui/vue';

const volume = ref(40);
const percent = (value: number) => `${value}%`;
</script>

<template>
  <MkSlider v-model="volume" label="Volume" show-value :step="5" :format-value="percent" />
</template>
