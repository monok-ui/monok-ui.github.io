<script setup lang="ts">
import { NumberInput } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <NumberInput
    label="Price in euros"
    name="price"
    :min="0"
    :step="0.1"
    decimal-separator=","
    :default-value="2.5"
  />
</template>
