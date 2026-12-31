<template>
  <mk-breadcrumb aria-label="Folder" :items="items" :max-items="3" @select="open" />
</template>

<script setup lang="ts">
const items = [
  { label: 'Files', href: '/pages/files/index' },
  { label: 'Clients', href: '/pages/clients/index' },
  { label: 'Northwind', href: '/pages/northwind/index' },
  { label: 'Contracts', href: '/pages/contracts/index' },
  { label: '2027' },
];
const open = (item: { href?: string }) => {
  if (item.href) uni.navigateTo({ url: item.href });
};
</script>
