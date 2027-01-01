<script setup lang="ts">
import { Badge } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px">
    <Badge>Draft</Badge>
    <Badge tone="accent">New</Badge>
    <Badge tone="success">Paid</Badge>
    <Badge tone="warning">Due soon</Badge>
    <Badge tone="danger">Overdue</Badge>
  </div>
</template>
