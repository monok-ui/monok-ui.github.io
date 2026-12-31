<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkTextarea } from '@monok-ui/vue';

const reason = ref('');
const error = ref('');
const send = () => {
  error.value = reason.value ? '' : 'Write a few words';
};
</script>

<template>
  <div style="display: grid; gap: 12px">
    <MkTextarea
      v-model="reason"
      label="Why are you leaving?"
      :error="error"
      @update:model-value="error = ''"
    />
    <div>
      <MkButton @click="send">Send</MkButton>
    </div>
  </div>
</template>
