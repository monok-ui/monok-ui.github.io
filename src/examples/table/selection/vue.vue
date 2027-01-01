<script setup lang="ts">
import { ref } from 'vue';
import { Table, type VueTableColumn } from '@monok-ui/sculpted-solid/vue';

interface FileRow {
  name: string;
  size: number;
}
const files: FileRow[] = [
  { name: 'Budget.xlsx', size: 84 },
  { name: 'Contract.pdf', size: 312 },
  { name: 'Logo.svg', size: 6 },
];
const columns: VueTableColumn<FileRow>[] = [
  { id: 'name', header: 'Name', accessor: (file) => file.name },
  { id: 'size', header: 'Size in KB', accessor: (file) => file.size, align: 'end' },
];
const selected = ref(['Logo.svg']);
</script>

<template>
  <Table
    v-model:selected-keys="selected"
    :caption="`Files, ${selected.length} selected`"
    :columns="columns"
    :rows="files"
    :row-key="(file: FileRow) => file.name"
  />
</template>
