<script setup lang="ts">
import { ref } from 'vue';
import { MkAvatar, MkMessage, MkMessageBar, MkMessageList } from '@monok-ui/vue';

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
    <MkMessageList aria-label="Project chat" style="height: 280px; overflow-y: auto">
      <MkMessage
        v-for="entry in entries"
        :key="entry.id"
        :from="entry.from"
        :author="entry.author"
        :time="entry.time"
        :status="entry.status"
      >
        <template v-if="entry.from === 'other'" #avatar><MkAvatar name="Ada" size="sm" /></template>
        {{ entry.text }}
      </MkMessage>
    </MkMessageList>
    <MkMessageBar v-model="draft" @send="send" />
  </div>
</template>
