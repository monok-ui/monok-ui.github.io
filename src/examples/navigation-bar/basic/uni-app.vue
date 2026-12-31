<template>
  <view style="display: flex; flex-direction: column; width: 100%; height: 220px">
    <mk-navigation-bar title="Inbox" subtitle="3 unread" large-title :scroll-top="scrollTop">
      <template #leading>
        <mk-back-button label="Mailboxes" @press="status = 'Went back to Mailboxes'" />
      </template>
      <template #trailing>
        <mk-button variant="ghost" size="sm" @press="status = 'Opened Edit mode'">Edit</mk-button>
      </template>
    </mk-navigation-bar>
    <scroll-view scroll-y style="flex: 1; min-height: 0" @scroll="onScroll">
      <view style="display: grid; gap: 12px; padding: 16px">
        <text>{{ status }}</text>
        <text v-for="mail in mails" :key="mail">{{ mail }}</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const mails = [
  'Quarterly budget review',
  'Flight confirmation to Lisbon',
  'Design review notes',
  'Invoice 2048 paid',
  'Team lunch on Friday',
];
const status = ref('Scroll to collapse the title');
const scrollTop = ref(0);
const onScroll = (event: { detail: { scrollTop: number } }) => {
  scrollTop.value = event.detail.scrollTop;
};
</script>
