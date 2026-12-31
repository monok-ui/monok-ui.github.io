<template>
  <view style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 16px; min-height: 150px">
    <mk-fab label="New draft" extended @press="last = 'New draft'" />
    <mk-fab label="Create" :items="items" @select="run">
      <template #item-icon="{ item }">
        <image :src="icons[item.id]" style="width: 16px; height: 16px" />
      </template>
    </mk-fab>
    <text style="font-size: 13px">Last action: {{ last }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const icon = (shape: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="#7c8493" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`
  )}`;
const icons: Record<string, string> = {
  note: icon('<path d="M4 2.5h6l2.5 2.5v8.5H4z"/><path d="M10 2.5V5h2.5"/>'),
  photo: icon(
    '<rect x="2" y="3" width="12" height="10" rx="2"/><circle cx="5.5" cy="6.5" r="1"/><path d="m2.5 11.5 3.5-3 2.5 2 2-1.5 3 2.5"/>'
  ),
};
const items = [
  { id: 'note', label: 'Note' },
  { id: 'photo', label: 'Photo' },
];
const last = ref('None yet');
const run = (id: string) => {
  last.value = items.find((item) => item.id === id)?.label ?? id;
};
</script>
