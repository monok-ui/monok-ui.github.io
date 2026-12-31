<script setup lang="ts">
import { MkBadge } from '@monok-ui/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px">
    <MkBadge>Draft</MkBadge>
    <MkBadge tone="accent">New</MkBadge>
    <MkBadge tone="success">Paid</MkBadge>
    <MkBadge tone="warning">Due soon</MkBadge>
    <MkBadge tone="danger">Overdue</MkBadge>
  </div>
</template>
