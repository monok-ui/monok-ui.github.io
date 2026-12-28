<template>
  <mk-list header="Settings" footer="Synced two minutes ago">
    <mk-list-item title="Wi-Fi" value="Studio" chevron pressable @press="openWifi" />
    <mk-list-item title="Quiet hours" description="Silence alerts overnight">
      <template #action><mk-switch v-model="quiet" aria-label="Quiet hours" /></template>
    </mk-list-item>
    <mk-list-item title="Sign out" destructive pressable @press="signOut" />
  </mk-list>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const quiet = ref(true);
const openWifi = () => console.log('Wi-Fi');
const signOut = () => console.log('Sign out');
</script>
