<script setup lang="ts">
import { ref } from 'vue';
import { MkTextarea } from '@monok-ui/vue';

const note = ref('');
</script>

<template>
  <MkTextarea v-model="note" label="Delivery note" :max-length="120" description="The driver sees this." />
</template>
