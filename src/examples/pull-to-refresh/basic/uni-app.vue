<template>
  <mk-pull-to-refresh :on-refresh="refresh" height="184px">
    <view style="display: grid; gap: 10px; padding: 16px">
      <text>Refreshed {{ count }} time(s)</text>
      <text v-for="departure in departures" :key="departure">{{ departure }}</text>
    </view>
  </mk-pull-to-refresh>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const departures = [
  'Flight LH 1167 — On time',
  'Train 204 — Platform 3',
  'Bus 42 — Due in 6 min',
  'Ferry B — Boarding',
];
const count = ref(0);
const refresh = async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  count.value += 1;
};
</script>
