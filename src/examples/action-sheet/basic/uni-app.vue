<template>
  <view style="display: grid; gap: 12px; justify-items: start">
    <view>
      <mk-action-sheet
        title="Meeting notes"
        description="Choose what to do with this copy."
        :items="items"
        @select="choose"
      >
        <template #trigger><mk-button variant="surface">Share note</mk-button></template>
      </mk-action-sheet>
    </view>
    <text style="font-size: 13px">Last choice: {{ choice }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const choice = ref('None yet');
const items = [
  { id: 'copy-link', label: 'Copy link' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'delete', label: 'Delete note', destructive: true },
];
const choose = (id: string) => {
  choice.value = id;
};
</script>
