<script setup lang="ts">
import { ref } from 'vue';
import { MkAlert, MkButton } from '@monok-ui/vue';

const open = ref(true);
</script>

<template>
  <MkAlert v-if="open" title="Import finished" tone="success" closable @close="open = false">
    All 248 contacts are in your list.
  </MkAlert>
  <MkButton v-else variant="surface" @click="open = true">Show the message again</MkButton>
</template>
