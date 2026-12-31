<template>
  <view style="display: grid; gap: 10px; width: 100%; max-width: 280px">
    <mk-wheel-date-picker v-model="value" aria-label="Arrival date" mode="date" />
    <text style="font-size: 13px">Value: {{ value }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const value = ref('2027-01-15');
</script>
