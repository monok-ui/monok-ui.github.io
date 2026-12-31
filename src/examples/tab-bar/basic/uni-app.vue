<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <text>Current tab: {{ tab }}</text>
    <mk-tab-bar v-model="tab" aria-label="App" :items="items">
      <template #icon="{ item }">
        <image :src="icons[item.value]" style="width: 20px; height: 20px" />
      </template>
    </mk-tab-bar>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const icon = (shape: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#7c8493" stroke-width="1.8">${shape}</svg>`
  )}`;
const icons: Record<string, string> = {
  home: icon('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  inbox: icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  account: icon('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>'),
};
const tab = ref('home');
const items = [
  { value: 'home', label: 'Home' },
  { value: 'inbox', label: 'Inbox', badge: 3 },
  { value: 'account', label: 'Account' },
];
</script>
