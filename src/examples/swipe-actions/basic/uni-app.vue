<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <mk-list aria-label="Messages">
      <mk-swipe-actions :leading="leading" :trailing="trailing">
        <mk-list-item title="Quarterly budget" description="Dana sent a file" />
      </mk-swipe-actions>
    </mk-list>
    <text>{{ last }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const last = ref('Swipe the row left or right');
const leading = [{ id: 'pin', label: 'Pin', onAction: () => (last.value = 'Pinned') }];
const trailing = [
  { id: 'archive', label: 'Archive', onAction: () => (last.value = 'Archived') },
  { id: 'delete', label: 'Delete', destructive: true, onAction: () => (last.value = 'Deleted') },
];
</script>
