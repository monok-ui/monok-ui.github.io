<template>
  <mk-dialog v-model:open="open" title="Invite a teammate" description="They get an email with a link.">
    <template #trigger><mk-button>Invite</mk-button></template>
    <mk-input label="Email" />
    <template #footer><mk-button @press="open = false">Send invite</mk-button></template>
  </mk-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
</script>
