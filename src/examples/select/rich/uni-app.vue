<template>
  <mk-select v-model="status" label="Status" :items="statuses" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const status = ref('online');
const statuses = [
  { value: 'online', label: 'Online', description: 'Everyone can reach you' },
  { value: 'busy', label: 'Busy', description: 'Only mentions get through' },
  { value: 'away', label: 'Away', description: 'Replies may take a while' },
];
</script>
