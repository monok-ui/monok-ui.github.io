<template>
  <view style="display: grid; gap: 12px">
    <mk-textarea v-model="reason" label="Why are you leaving?" :error="error" />
    <view><mk-button @press="send">Send</mk-button></view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const reason = ref('');
const error = ref('');
watch(reason, () => {
  error.value = '';
});
const send = () => {
  error.value = reason.value ? '' : 'Write a few words';
};
</script>
