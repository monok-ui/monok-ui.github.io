<script setup lang="ts">
import { ref } from 'vue';
import { MkList, MkListItem, MkSwitch } from '@monok-ui/vue';

const quiet = ref(true);
const status = ref('Settings');
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%">
    <MkList header="Settings" footer="Synced two minutes ago">
      <MkListItem title="Wi-Fi" value="Studio" chevron pressable @press="status = 'Opened Wi-Fi'" />
      <MkListItem title="Quiet hours" description="Silence alerts overnight">
        <template #action><MkSwitch v-model="quiet" aria-label="Quiet hours" /></template>
      </MkListItem>
      <MkListItem title="Sign out" destructive pressable @press="status = 'Signed out'" />
    </MkList>
    <p style="margin: 0">{{ status }}</p>
  </div>
</template>
