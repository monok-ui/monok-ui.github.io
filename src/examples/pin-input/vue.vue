<script setup lang="ts">
import { ref } from 'vue';
import { MkPinInput } from '@monok-ui/vue';

const code = ref('');
const check = (value: string) => console.log('Check', value);
</script>

<template>
  <MkPinInput v-model="code" label="Code from the text message" @complete="check" />
</template>
