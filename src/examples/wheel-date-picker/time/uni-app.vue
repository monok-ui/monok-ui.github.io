<template>
  <view style="display: grid; gap: 10px; width: 100%; max-width: 260px">
    <mk-wheel-date-picker v-model="value" aria-label="Reminder time" mode="time" :minute-step="5" />
    <text style="font-size: 13px">Value: {{ value }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const value = ref('09:30');
</script>
