<script setup lang="ts">
import { Tabs } from '@monok-ui/sculpted-solid/vue';

const items = [
  { value: 'profile', label: 'Profile', content: 'Your name and photo, as others see them.' },
  { value: 'security', label: 'Security', content: 'Password, passkeys and active sessions.' },
  { value: 'billing', label: 'Billing', content: 'Only owners can change billing.', disabled: true },
];
</script>

<template>
  <Tabs
    label="Settings"
    orientation="vertical"
    activation-mode="manual"
    style="width: min(100%, 460px)"
    :items="items"
  />
</template>
