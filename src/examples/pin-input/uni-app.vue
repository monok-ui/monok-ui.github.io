<template>
  <mk-pin-input v-model="code" label="Code from the text message" :length="6" @complete="check" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('');
const check = (value: string) => console.log('Check', value);
</script>
