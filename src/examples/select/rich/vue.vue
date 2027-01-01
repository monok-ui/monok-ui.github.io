<script setup lang="ts">
import { Select } from '@monok-ui/sculpted-solid/vue';

const statuses = [
  { value: 'online', label: 'Online', description: 'Everyone can reach you' },
  { value: 'busy', label: 'Busy', description: 'Only mentions get through' },
  { value: 'away', label: 'Away', description: 'Replies may take a while' },
];
const colors: Record<string, string> = { online: '#24b45a', busy: '#d97706', away: '#868d9b' };
</script>

<template>
  <Select label="Status" :items="statuses" default-value="online">
    <template #icon="{ item }">
      <span
        aria-hidden="true"
        :style="{ width: '10px', height: '10px', borderRadius: '10px', background: colors[item.value] }"
      />
    </template>
  </Select>
</template>
