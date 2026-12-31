<template>
  <mk-field label="Code from the text message" description="Try 123456." :error="error">
    <mk-pin-input
      label="Code from the text message"
      :length="6"
      @update:modelValue="error = ''"
      @complete="check"
    />
  </mk-field>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const error = ref('');
const check = (code: string) => {
  error.value = code === '123456' ? '' : 'This code is not right.';
};
</script>
