<script setup lang="ts">
import { MkSelect } from '@monok-ui/vue';

const statuses = [
  { value: 'online', label: 'Online', description: 'Everyone can reach you' },
  { value: 'busy', label: 'Busy', description: 'Only mentions get through' },
  { value: 'away', label: 'Away', description: 'Replies may take a while' },
];
const colors: Record<string, string> = { online: '#24b45a', busy: '#d97706', away: '#868d9b' };
</script>

<template>
  <MkSelect label="Status" :items="statuses" default-value="online">
    <template #icon="{ item }">
      <span
        aria-hidden="true"
        :style="{ width: '10px', height: '10px', borderRadius: '10px', background: colors[item.value] }"
      />
    </template>
  </MkSelect>
</template>
