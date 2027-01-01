<script setup lang="ts">
import { ref } from 'vue';
import { Slider } from '@monok-ui/sculpted-solid/vue';

const volume = ref(40);
const percent = (value: number) => `${value}%`;
</script>

<template>
  <Slider v-model="volume" label="Volume" show-value :step="5" :format-value="percent" />
</template>
