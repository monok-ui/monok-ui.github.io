<template>
  <mk-button @press="next('email')">Continue with email</mk-button>
  <mk-separator label="or" />
  <mk-button variant="surface" @press="next('passkey')">Continue with a passkey</mk-button>
</template>

<script setup lang="ts">
const next = (method: string) => console.log(method);
</script>
