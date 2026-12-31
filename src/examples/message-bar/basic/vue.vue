<script setup lang="ts">
import { ref } from 'vue';
import { MkMessageBar } from '@monok-ui/vue';

const lastSent = ref('Nothing sent yet');
</script>

<template>
  <div style="display: grid; gap: 10px; max-width: 280px; width: 100%">
    <MkMessageBar placeholder="Write a message" @send="lastSent = $event" />
    <span style="font-size: 13px">Last sent: {{ lastSent }}</span>
  </div>
</template>
