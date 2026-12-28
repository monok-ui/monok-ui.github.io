<script setup lang="ts">
import { MkBreadcrumb } from '@monok-ui/vue';

const items = [{ label: 'Home', href: '/' }, { label: 'Components', href: '/components/' }, { label: 'Breadcrumb' }];
</script>

<template>
  <MkBreadcrumb :items="items" />
</template>
