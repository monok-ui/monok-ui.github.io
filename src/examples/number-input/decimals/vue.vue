<script setup lang="ts">
import { MkNumberInput } from '@monok-ui/vue';
</script>

<template>
  <MkNumberInput
    label="Price in euros"
    name="price"
    :min="0"
    :step="0.1"
    decimal-separator=","
    :default-value="2.5"
  />
</template>
