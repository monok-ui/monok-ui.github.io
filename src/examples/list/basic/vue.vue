<script setup lang="ts">
import { ref } from 'vue';
import { List, ListItem, Switch } from '@monok-ui/sculpted-solid/vue';

const quiet = ref(true);
const status = ref('Settings');
</script>

<template>
  <div style="display: grid; gap: 12px; width: 100%">
    <List header="Settings" footer="Synced two minutes ago">
      <ListItem title="Wi-Fi" value="Studio" chevron pressable @press="status = 'Opened Wi-Fi'" />
      <ListItem title="Quiet hours" description="Silence alerts overnight">
        <template #action><Switch v-model="quiet" aria-label="Quiet hours" /></template>
      </ListItem>
      <ListItem title="Sign out" destructive pressable @press="status = 'Signed out'" />
    </List>
    <p style="margin: 0">{{ status }}</p>
  </div>
</template>
