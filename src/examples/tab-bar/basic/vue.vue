<script setup lang="ts">
import { ref } from 'vue';
import { TabBar, type VueTabBarItem } from '@monok-ui/sculpted-solid/vue';

const tab = ref('home');
const items: VueTabBarItem[] = [
  { value: 'home', label: 'Home' },
  { value: 'inbox', label: 'Inbox', badge: 3 },
  { value: 'account', label: 'Account' },
];
</script>

<template>
  <div style="display: grid; gap: 12px; width: min(100%, 320px)">
    <p style="margin: 0">Current tab: {{ tab }}</p>
    <TabBar v-model="tab" aria-label="App" :items="items">
      <template #icon="{ item }">
        <svg v-if="item.value === 'home'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
        <svg v-else-if="item.value === 'inbox'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
        </svg>
      </template>
    </TabBar>
  </div>
</template>
