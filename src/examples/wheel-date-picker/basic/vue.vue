<script setup lang="ts">
import { ref } from 'vue';
import { MkWheelDatePicker } from '@monok-ui/vue';

const value = ref('2027-01-15');
</script>

<template>
  <MkWheelDatePicker v-model="value" aria-label="Arrival date" mode="date" />
</template>
