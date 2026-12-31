<template>
  <view style="display: grid; gap: 16px; justify-items: center">
    <view>
      <mk-dropdown-menu label="Project" :items="items" @select="run">
        <template #trigger><mk-button variant="surface">Project actions</mk-button></template>
      </mk-dropdown-menu>
    </view>
    <text>Last action: {{ last }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const last = ref('nothing yet');
const items = [
  { id: 'rename', label: 'Rename' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'transfer', label: 'Transfer ownership', disabled: true },
  { type: 'separator' },
  { id: 'delete', label: 'Delete project', destructive: true },
];
const run = (id: string) => {
  last.value = items.find((item) => item.id === id)?.label ?? id;
};
</script>
