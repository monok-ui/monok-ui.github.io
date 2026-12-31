<template>
  <view style="box-sizing: border-box; width: 100%; height: 220px; padding: 8px">
    <mk-sidebar v-model="page" v-model:open="open" label="Mailboxes" :groups="groups">
      <view style="display: grid; gap: 12px; justify-items: start; padding: 16px">
        <mk-button variant="surface" size="sm" @press="open = !open">
          {{ open ? 'Hide menu' : 'Show menu' }}
        </mk-button>
        <text>Viewing: {{ page }}</text>
      </view>
    </mk-sidebar>
  </view>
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
