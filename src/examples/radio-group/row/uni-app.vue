<template>
  <mk-radio-group v-model="size" label="Size" orientation="horizontal" :items="sizes" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const size = ref('m');
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];
</script>
