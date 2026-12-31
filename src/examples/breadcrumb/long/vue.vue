<script setup lang="ts">
import { MkBreadcrumb } from '@monok-ui/vue';

const items = [
  { label: 'Files', href: '/' },
  { label: 'Clients', href: '/start/' },
  { label: 'Northwind', href: '/theming/' },
  { label: 'Contracts', href: '/advanced/' },
  { label: '2027' },
];
</script>

<template>
  <MkBreadcrumb aria-label="Folder" :max-items="3" :items="items" />
</template>
