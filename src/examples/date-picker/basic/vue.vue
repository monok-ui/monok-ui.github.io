<script setup lang="ts">
import { ref } from 'vue';
import { MkDatePicker } from '@monok-ui/vue';

const day = ref<string | null>('2027-01-15');
</script>

<template>
  <MkDatePicker v-model="day" label="Arrival" description="Check-in starts at three." />
</template>
