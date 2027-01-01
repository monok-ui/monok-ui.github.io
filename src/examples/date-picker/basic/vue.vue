<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from '@monok-ui/sculpted-solid/vue';

const day = ref<string | null>('2027-01-15');
</script>

<template>
  <DatePicker v-model="day" label="Arrival" description="Check-in starts at three." />
</template>
