<script setup lang="ts">
import { ref } from 'vue';
import { MkList, MkListItem, MkSwitch } from '@monok-ui/vue';

const quiet = ref(true);
const openWifi = () => console.log('Wi-Fi');
const signOut = () => console.log('Sign out');
</script>

<template>
  <MkList header="Settings" footer="Synced two minutes ago">
    <MkListItem title="Wi-Fi" value="Studio" chevron pressable @press="openWifi" />
    <MkListItem title="Quiet hours" description="Silence alerts overnight">
      <template #action><MkSwitch v-model="quiet" aria-label="Quiet hours" /></template>
    </MkListItem>
    <MkListItem title="Sign out" destructive pressable @press="signOut" />
  </MkList>
</template>
