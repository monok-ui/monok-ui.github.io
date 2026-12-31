<template>
  <mk-number-input
    v-model="guests"
    label="Guests"
    :min="1"
    :max="12"
    description="Up to twelve at one table."
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const guests = ref(2);
</script>
