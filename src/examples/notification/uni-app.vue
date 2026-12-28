<template>
  <mk-button variant="surface" @press="open = true">Show notification</mk-button>
  <mk-notification
    v-model:open="open"
    title="Dana"
    time="now"
    description="The draft looks ready to send."
    :on-press="() => (open = false)"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
</script>
