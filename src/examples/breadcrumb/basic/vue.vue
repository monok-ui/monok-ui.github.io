<script setup lang="ts">
import { MkBreadcrumb } from '@monok-ui/vue';

const items = [{ label: 'Home', href: '/' }, { label: 'Market', href: '/market/' }, { label: 'Breadcrumb' }];
</script>

<template>
  <MkBreadcrumb :items="items" />
</template>
