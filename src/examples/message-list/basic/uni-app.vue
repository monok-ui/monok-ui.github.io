<template>
  <view style="display: grid; gap: 10px; width: 100%; max-width: 280px">
    <mk-message-list aria-label="Project chat" height="280px" :scroll-top="scrollTop">
      <block v-for="(entry, index) in entries" :key="entry.id">
        <mk-message
          :from="entry.from"
          :author="entry.author"
          :time="entry.time"
          :status="entry.status"
          :group-first="entries[index - 1]?.from !== entry.from"
          :group-last="entries[index + 1]?.from !== entry.from"
        >
          <template v-if="entry.from === 'other'" #avatar><mk-avatar name="Ada" size="sm" /></template>
          {{ entry.text }}
        </mk-message>
      </block>
    </mk-message-list>
    <mk-message-bar v-model="draft" @send="send" />
  </view>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue';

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
const scrollTop = ref(0);
const send = async (text: string) => {
  entries.value.push({ id: entries.value.length + 1, from: 'me', text, status: 'Sent' });
  draft.value = '';
  await nextTick();
  // Any number past the end scrolls to the newest message.
  scrollTop.value = entries.value.length * 1000;
};
</script>
