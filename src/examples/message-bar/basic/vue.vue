<script setup lang="ts">
import { ref } from 'vue';
import { MessageBar } from '@monok-ui/sculpted-solid/vue';

const lastSent = ref('Nothing sent yet');
</script>

<template>
  <div style="display: grid; gap: 10px; max-width: 280px; width: 100%">
    <MessageBar placeholder="Write a message" @send="lastSent = $event" />
    <span style="font-size: 13px">Last sent: {{ lastSent }}</span>
  </div>
</template>
