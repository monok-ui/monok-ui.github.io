<script setup lang="ts">
import { Breadcrumb } from '@monok-ui/sculpted-solid/vue';

const items = [{ label: 'Home', href: '/' }, { label: 'Market', href: '/market/' }, { label: 'Breadcrumb' }];
</script>

<template>
  <Breadcrumb :items="items" />
</template>
