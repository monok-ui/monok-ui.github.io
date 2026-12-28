<template>
  <mk-sidebar v-model="page" v-model:open="open" label="Mailboxes" :groups="groups">
    <mk-button variant="surface" size="sm" @press="open = !open">
      {{ open ? 'Hide menu' : 'Show menu' }}
    </mk-button>
  </mk-sidebar>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const page = ref('inbox');
const open = ref(false);
const groups = [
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
