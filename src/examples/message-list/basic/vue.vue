<script setup lang="ts">
import { ref } from 'vue';
import { Avatar, Message, MessageBar, MessageList } from '@monok-ui/sculpted-solid/vue';

interface Entry {
  id: number;
  from: 'me' | 'other';
  author?: string;
  text: string;
  time?: string;
  status?: string;
}
const entries = ref<Entry[]>([
  { id: 1, from: 'other', author: 'Ada', text: "Did Tuesday's notes arrive?" },
  { id: 2, from: 'other', author: 'Ada', text: 'I updated the schedule.', time: '09:40' },
  { id: 3, from: 'me', text: 'Yes, reading them now.', time: '09:41', status: 'Read' },
]);
const draft = ref('');
const send = (text: string) => {
  entries.value.push({ id: entries.value.length + 1, from: 'me', text, status: 'Sent' });
  draft.value = '';
};
</script>

<template>
  <div style="display: grid; gap: 10px; max-width: 280px; width: 100%">
    <MessageList aria-label="Project chat" style="height: 280px; overflow-y: auto">
      <Message
        v-for="entry in entries"
        :key="entry.id"
        :from="entry.from"
        :author="entry.author"
        :time="entry.time"
        :status="entry.status"
      >
        <template v-if="entry.from === 'other'" #avatar><Avatar name="Ada" size="sm" /></template>
        {{ entry.text }}
      </Message>
    </MessageList>
    <MessageBar v-model="draft" @send="send" />
  </div>
</template>
