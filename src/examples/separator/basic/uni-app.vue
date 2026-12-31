<template>
  <view style="display: grid; gap: 16px; width: 260px">
    <mk-button @press="next('email')">Continue with email</mk-button>
    <mk-separator label="or" />
    <mk-button variant="surface" @press="next('passkey')">Continue with a passkey</mk-button>
  </view>
</template>

<script setup lang="ts">
const next = (method: string) => console.log(method);
</script>
