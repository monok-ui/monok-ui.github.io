<script setup lang="ts">
import { ref } from 'vue';
import { MkPullToRefresh } from '@monok-ui/vue';

const count = ref(0);
const refresh = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  count.value += 1;
};
</script>

<template>
  <MkPullToRefresh :on-refresh="refresh" style="height: 160px">
    <p>Refreshed {{ count }} time(s)</p>
  </MkPullToRefresh>
</template>
