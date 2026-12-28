<template>
  <mk-date-picker
    v-model="day"
    label="Arrival"
    description="Check-in starts at three."
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const day = ref<string | null>('2027-01-15');
</script>
