<script setup lang="ts">
import { ref } from 'vue';
import { Select } from '@monok-ui/sculpted-solid/vue';

const role = ref('editor');
const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'admin', label: 'Admin' },
  { value: 'owner', label: 'Owner', disabled: true },
];
</script>

<template>
  <Select v-model="role" label="Role" :items="roles" />
</template>
