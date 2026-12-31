<template>
  <view style="display: flex; align-items: center; gap: 12px">
    <view><mk-color-well v-model="color" label="Accent color" /></view>
    <text style="font-size: 13px">Accent: {{ color }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const color = ref('#007AFF');
</script>
