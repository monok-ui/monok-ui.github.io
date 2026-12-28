<script setup lang="ts">
import { MkBackButton, MkButton, MkNavigationBar } from '@monok-ui/vue';
</script>

<template>
  <MkNavigationBar title="Inbox" subtitle="3 unread" large-title>
    <template #leading><MkBackButton label="Mailboxes" /></template>
    <template #trailing><MkButton variant="ghost" size="sm">Edit</MkButton></template>
  </MkNavigationBar>
</template>
