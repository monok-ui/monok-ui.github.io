<script setup lang="ts">
import { ref } from 'vue';
import { Slider } from '@monok-ui/sculpted-solid/vue';

const saved = ref(300);
const dollars = (value: number) => `$${value}`;
</script>

<template>
  <div style="display: grid; gap: 12px">
    <Slider
      label="Highest price"
      show-value
      :min="100"
      :max="1000"
      :step="50"
      :default-value="300"
      :format-value="dollars"
      @commit="saved = $event"
    />
    <output>Searching up to ${{ saved }}</output>
  </div>
</template>
