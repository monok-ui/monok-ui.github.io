<script setup lang="ts">
import { ref } from 'vue';
import { Alert, Button } from '@monok-ui/sculpted-solid/vue';

const open = ref(true);
</script>

<template>
  <Alert v-if="open" title="Import finished" tone="success" closable @close="open = false">
    All 248 contacts are in your list.
  </Alert>
  <Button v-else variant="surface" @click="open = true">Show the message again</Button>
</template>
