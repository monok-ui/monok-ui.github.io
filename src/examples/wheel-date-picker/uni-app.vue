<template>
  <mk-wheel-date-picker v-model="value" aria-label="Arrival date" mode="date" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const value = ref('2027-01-15');
</script>
