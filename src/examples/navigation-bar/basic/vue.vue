<script setup lang="ts">
import { ref } from 'vue';
import { BackButton, Button, NavigationBar } from '@monok-ui/sculpted-solid/vue';

const status = ref('Scroll to collapse the title');
</script>

<template>
  <div style="height: 220px; overflow-y: auto; width: 100%">
    <NavigationBar title="Inbox" subtitle="3 unread" large-title>
      <template #leading>
        <BackButton label="Mailboxes" @click="status = 'Went back to Mailboxes'" />
      </template>
      <template #trailing>
        <Button variant="ghost" size="sm" @press="status = 'Opened Edit mode'">Edit</Button>
      </template>
    </NavigationBar>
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
