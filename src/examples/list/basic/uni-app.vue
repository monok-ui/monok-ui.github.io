<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <mk-list header="Settings" footer="Synced two minutes ago">
      <mk-list-item title="Wi-Fi" value="Studio" chevron pressable @press="status = 'Opened Wi-Fi'" />
      <mk-list-item title="Quiet hours" description="Silence alerts overnight">
        <template #action><mk-switch v-model="quiet" aria-label="Quiet hours" /></template>
      </mk-list-item>
      <mk-list-item title="Sign out" destructive pressable @press="status = 'Signed out'" />
    </mk-list>
    <text>{{ status }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const quiet = ref(true);
const status = ref('Settings');
</script>
