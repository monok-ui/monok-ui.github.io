<template>
  <mk-select v-model="role" label="Role" :items="roles" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const role = ref('editor');
const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'admin', label: 'Admin' },
];
</script>
