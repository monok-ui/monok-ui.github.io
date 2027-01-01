<template>
  <mk-select v-model="status" label="Status" :items="statuses">
    <template #icon="{ item }">
      <view
        aria-hidden="true"
        :style="{ width: '10px', height: '10px', borderRadius: '10px', background: colors[item.value] }"
      />
    </template>
  </mk-select>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const status = ref('online');
const statuses = [
  { value: 'online', label: 'Online', description: 'Everyone can reach you' },
  { value: 'busy', label: 'Busy', description: 'Only mentions get through' },
  { value: 'away', label: 'Away', description: 'Replies may take a while' },
];
const colors: Record<string, string> = { online: '#24b45a', busy: '#d97706', away: '#868d9b' };
</script>
