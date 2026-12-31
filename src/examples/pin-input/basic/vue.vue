<script setup lang="ts">
import { ref } from 'vue';
import { MkPinInput } from '@monok-ui/vue';

const error = ref('');
const check = (code: string) => {
  error.value = code === '123456' ? '' : 'This code is not right.';
};
</script>

<template>
  <MkPinInput
    label="Code from the text message"
    name="code"
    description="Try 123456."
    :error="error"
    @update:model-value="error = ''"
    @complete="check"
  />
</template>
