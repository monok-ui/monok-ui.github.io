<script setup lang="ts">
import { ref } from 'vue';
import { Button, Sidebar, type VueSidebarGroup } from '@monok-ui/sculpted-solid/vue';

const page = ref('inbox');
const open = ref(true);
const groups: VueSidebarGroup[] = [
  {
    label: 'Mailboxes',
    collapsible: true,
    items: [
      { value: 'inbox', label: 'Inbox', badge: 4 },
      { value: 'drafts', label: 'Drafts' },
      { value: 'sent', label: 'Sent' },
    ],
  },
];
</script>

<template>
  <Sidebar v-model="page" v-model:open="open" label="Mailboxes" :groups="groups">
    <Button variant="surface" size="sm" @click="open = !open">
      {{ open ? 'Hide menu' : 'Show menu' }}
    </Button>
  </Sidebar>
</template>
