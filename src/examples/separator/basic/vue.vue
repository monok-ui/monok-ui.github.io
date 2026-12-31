<script setup lang="ts">
import { MkButton, MkSeparator } from '@monok-ui/vue';
</script>

<template>
  <div style="display: grid; gap: 16px; width: 260px">
    <MkButton>Continue with email</MkButton>
    <MkSeparator label="or" />
    <MkButton variant="surface">Continue with a passkey</MkButton>
  </div>
</template>
