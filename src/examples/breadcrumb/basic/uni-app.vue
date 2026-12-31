<template>
  <mk-breadcrumb :items="items" @select="open" />
</template>

<script setup lang="ts">
const items = [
  { label: 'Home', href: '/pages/home/index' },
  { label: 'Components', href: '/pages/components/index' },
  { label: 'Breadcrumb' },
];
const open = (item: { href?: string }) => {
  if (item.href) uni.navigateTo({ url: item.href });
};
</script>
