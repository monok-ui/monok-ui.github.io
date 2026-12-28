<template>
  <mk-tab-bar v-model="tab" aria-label="App" :items="items" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const tab = ref('home');
const items = [
  { value: 'home', label: 'Home' },
  { value: 'inbox', label: 'Inbox', badge: 3 },
  { value: 'account', label: 'Account' },
];
</script>
