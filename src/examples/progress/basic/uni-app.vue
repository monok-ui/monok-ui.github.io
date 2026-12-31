<template>
  <view style="display: grid; gap: 20px; justify-items: start; width: 280px">
    <mk-progress label="Uploading" :value="done" :max="8" show-value style="width: 100%" />
    <mk-button variant="surface" @press="done = (done + 1) % 9">Next file</mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const done = ref(3);
</script>
