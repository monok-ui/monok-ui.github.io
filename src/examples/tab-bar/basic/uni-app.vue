<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <text>Current tab: {{ tab }}</text>
    <mk-tab-bar v-model="tab" aria-label="App" :items="items">
      <template #icon="{ item, active }">
        <image :src="icons[item.value][active ? 'active' : 'idle']" style="width: 20px; height: 20px" />
      </template>
    </mk-tab-bar>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const icon = (shape: string, color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8">${shape}</svg>`
  )}`;
const pair = (shape: string) => ({
  active: icon(shape, '#0062d6'),
  idle: icon(shape, '#7c8493'),
});
const icons: Record<string, { active: string; idle: string }> = {
  home: pair('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  inbox: pair('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  account: pair('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/>'),
};
const tab = ref('home');
const items = [
  { value: 'home', label: 'Home' },
  { value: 'inbox', label: 'Inbox', badge: 3 },
  { value: 'account', label: 'Account' },
];
</script>
