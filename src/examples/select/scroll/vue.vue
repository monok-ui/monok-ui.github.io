<script setup lang="ts">
import { Select } from '@monok-ui/sculpted-solid/vue';

const zones = ['Auckland', 'Berlin', 'Chicago', 'Dubai', 'Lima', 'Lagos', 'Oslo', 'Seoul', 'Tokyo'].map(
  (city) => ({ value: city.toLowerCase(), label: city })
);
</script>

<template>
  <div
    tabindex="0"
    role="region"
    aria-label="Scrolling panel"
    style="height: 130px; overflow: auto; padding: 16px; border: 1px dashed gray"
  >
    <Select label="Time zone" :items="zones" />
    <p style="height: 160px; margin-top: 16px">Scroll this panel while the list is open.</p>
  </div>
</template>
