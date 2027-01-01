<script setup lang="ts">
import { ref } from 'vue';
import { Button, Textarea } from '@monok-ui/sculpted-solid/vue';

const reason = ref('');
const error = ref('');
const send = () => {
  error.value = reason.value ? '' : 'Write a few words';
};
</script>

<template>
  <div style="display: grid; gap: 12px">
    <Textarea
      v-model="reason"
      label="Why are you leaving?"
      :error="error"
      @update:model-value="error = ''"
    />
    <div>
      <Button @click="send">Send</Button>
    </div>
  </div>
</template>
