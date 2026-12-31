<template>
  <mk-table
    v-model:selected-keys="selected"
    :caption="`Files, ${selected.length} selected`"
    :columns="columns"
    :rows="files"
    :row-key="(file: File) => file.name"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface File {
  name: string;
  size: number;
}
const files: File[] = [
  { name: 'Budget.xlsx', size: 84 },
  { name: 'Contract.pdf', size: 312 },
  { name: 'Logo.svg', size: 6 },
];
const columns = [
  { id: 'name', header: 'Name', accessor: (file: File) => file.name },
  { id: 'size', header: 'Size in KB', accessor: (file: File) => file.size, align: 'end' },
];
const selected = ref(['Logo.svg']);
</script>
