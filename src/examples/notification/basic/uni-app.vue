<template>
  <mk-button variant="surface" @press="open = true">Show notification</mk-button>
  <mk-notification
    v-model:open="open"
    title="Dana"
    time="now"
    description="The draft looks ready to send."
    :on-press="() => (open = false)"
  >
    <template #icon><image :src="mail" style="width: 18px; height: 18px" /></template>
  </mk-notification>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const mail = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none" stroke="#7c8493" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3.5" width="14" height="11" rx="2"/><path d="m2.5 4.5 6.5 5 6.5-5"/></svg>'
)}`;
const open = ref(false);
</script>
