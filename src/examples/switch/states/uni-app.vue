<template>
  <view style="display: grid; gap: 16px">
    <mk-switch v-model="wifi" label="Sync over Wi-Fi" />
    <mk-switch v-model="mobile" label="Sync over mobile data" />
    <mk-switch label="Managed by your company" default-checked disabled />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const wifi = ref(true);
const mobile = ref(false);
</script>
