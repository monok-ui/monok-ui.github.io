<script setup lang="ts">
import { ref } from 'vue';
import { NumberInput } from '@monok-ui/sculpted-solid/vue';

const guests = ref<number | null>(2);
</script>

<template>
  <NumberInput
    v-model="guests"
    label="Guests"
    :min="1"
    :max="12"
    description="Up to twelve at one table."
  />
</template>
