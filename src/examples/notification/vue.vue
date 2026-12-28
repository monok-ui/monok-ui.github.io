<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkNotification } from '@monok-ui/vue';

const open = ref(false);
</script>

<template>
  <MkButton variant="surface" @click="open = true">Show notification</MkButton>
  <MkNotification
    v-model:open="open"
    title="Dana"
    time="now"
    description="The draft looks ready to send."
    :on-press="() => (open = false)"
  />
</template>
