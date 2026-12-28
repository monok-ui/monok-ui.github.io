<template>
  <mk-pull-to-refresh :on-refresh="refresh" height="160px">
    <text>Refreshed {{ count }} time(s)</text>
  </mk-pull-to-refresh>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
const refresh = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  count.value += 1;
};
</script>
