<script setup lang="ts">
import { Button, Separator } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: grid; gap: 16px; width: 260px">
    <Button>Continue with email</Button>
    <Separator label="or" />
    <Button variant="surface">Continue with a passkey</Button>
  </div>
</template>
