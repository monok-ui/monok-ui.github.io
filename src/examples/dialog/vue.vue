<script setup lang="ts">
import { MkButton, MkDialog, MkInput } from '@monok-ui/vue';
</script>

<template>
  <MkDialog title="Invite a teammate" description="They get an email with a link.">
    <template #trigger><MkButton>Invite</MkButton></template>
    <MkInput label="Email" type="email" />
    <template #footer="{ close }"><MkButton @click="close">Send invite</MkButton></template>
  </MkDialog>
</template>
