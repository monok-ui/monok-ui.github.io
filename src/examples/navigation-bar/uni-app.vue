<template>
  <mk-navigation-bar title="Inbox" subtitle="3 unread" large-title :scroll-top="scrollTop">
    <template #leading><mk-back-button label="Mailboxes" @press="goBack" /></template>
    <template #trailing><mk-button variant="ghost" size="sm">Edit</mk-button></template>
  </mk-navigation-bar>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const scrollTop = ref(0);
const goBack = () => {};
</script>
