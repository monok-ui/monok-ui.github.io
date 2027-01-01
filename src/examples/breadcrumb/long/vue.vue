<script setup lang="ts">
import { Breadcrumb } from '@monok-ui/sculpted-solid/vue';

const items = [
  { label: 'Files', href: '/' },
  { label: 'Clients', href: '/start/' },
  { label: 'Northwind', href: '/theming/' },
  { label: 'Contracts', href: '/advanced/' },
  { label: '2027' },
];
</script>

<template>
  <Breadcrumb aria-label="Folder" :max-items="3" :items="items" />
</template>
