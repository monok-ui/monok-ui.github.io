<script setup lang="ts">
import { ref } from 'vue';
import { MkTabBar, type VueTabBarItem } from '@monok-ui/vue';

const tab = ref('home');
const items: VueTabBarItem[] = [
  { value: 'home', label: 'Home' },
  { value: 'inbox', label: 'Inbox', badge: 3 },
  { value: 'account', label: 'Account' },
];
</script>

<template>
  <MkTabBar v-model="tab" aria-label="App" :items="items" />
</template>
