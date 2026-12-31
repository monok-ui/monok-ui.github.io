<template>
  <view style="display: grid; gap: 10px; width: 100%; max-width: 280px">
    <mk-message-bar placeholder="Write a message" @send="send" />
    <text style="font-size: 13px">Last sent: {{ lastSent }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const lastSent = ref('Nothing sent yet');
const send = (text: string) => {
  lastSent.value = text;
};
</script>
