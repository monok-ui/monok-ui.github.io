<template>
  <view v-if="open" style="max-width: 280px">
    <mk-tip
      v-model:open="open"
      inline
      title="Pin frequent lists"
      description="Drag a list to the top of the sidebar to keep it in view."
      :actions="actions"
    >
      <template #icon><image :src="spark" style="width: 20px; height: 20px" /></template>
    </mk-tip>
  </view>
  <view v-else>
    <mk-button variant="surface" @press="open = true">Show tip again</mk-button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const spark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="#7c8493" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.5v3m0 9v3M2.5 10h3m9 0h3m-2.8-5.2-2.1 2.1M7.4 12.6l-2.1 2.1m0-9.9 2.1 2.1m5.2 5.2 2.1 2.1"/></svg>'
)}`;
const open = ref(true);
const actions = [{ id: 'dismiss', label: 'Dismiss', onSelect: () => (open.value = false) }];
</script>
