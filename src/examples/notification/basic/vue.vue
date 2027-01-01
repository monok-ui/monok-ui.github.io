<script setup lang="ts">
import { ref } from 'vue';
import { Button, Notification } from '@monok-ui/sculpted-solid/vue';

const open = ref(false);
</script>

<template>
  <Button variant="surface" @click="open = true">Show notification</Button>
  <Notification
    v-model:open="open"
    title="Dana"
    time="now"
    description="The draft looks ready to send."
    :duration-ms="4000"
    :on-press="() => (open = false)"
  >
    <template #icon>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="3.5" width="14" height="11" rx="2" />
        <path d="m2.5 4.5 6.5 5 6.5-5" />
      </svg>
    </template>
  </Notification>
</template>
