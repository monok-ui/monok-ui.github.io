<script setup lang="ts">
import { ref } from 'vue';
import { MkBackButton, MkButton, MkNavigationBar } from '@monok-ui/vue';

const status = ref('Scroll to collapse the title');
</script>

<template>
  <div style="height: 220px; overflow-y: auto; width: 100%">
    <MkNavigationBar title="Inbox" subtitle="3 unread" large-title>
      <template #leading>
        <MkBackButton label="Mailboxes" @click="status = 'Went back to Mailboxes'" />
      </template>
      <template #trailing>
        <MkButton variant="ghost" size="sm" @press="status = 'Opened Edit mode'">Edit</MkButton>
      </template>
    </MkNavigationBar>
    <div style="display: grid; gap: 12px; padding: 16px">
      <p style="margin: 0">{{ status }}</p>
      <p style="margin: 0">Quarterly budget review</p>
      <p style="margin: 0">Flight confirmation to Lisbon</p>
      <p style="margin: 0">Design review notes</p>
      <p style="margin: 0">Invoice 2048 paid</p>
      <p style="margin: 0">Team lunch on Friday</p>
    </div>
  </div>
</template>
