<script setup lang="ts">
import { ref } from 'vue';
import { PullToRefresh } from '@monok-ui/sculpted-solid/vue';

const count = ref(0);
const refresh = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  count.value += 1;
};
</script>

<template>
  <PullToRefresh :on-refresh="refresh" style="width: 100%; height: 184px">
    <div style="display: grid; gap: 10px; padding: 16px">
      <p style="margin: 0">Refreshed {{ count }} time(s)</p>
      <p style="margin: 0">Flight LH 1167 — On time</p>
      <p style="margin: 0">Train 204 — Platform 3</p>
      <p style="margin: 0">Bus 42 — Due in 6 min</p>
      <p style="margin: 0">Ferry B — Boarding</p>
    </div>
  </PullToRefresh>
</template>
