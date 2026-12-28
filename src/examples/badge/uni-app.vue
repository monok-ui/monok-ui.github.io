<template>
  <mk-badge>Draft</mk-badge>
  <mk-badge tone="accent">New</mk-badge>
  <mk-badge :tone="paid">Paid</mk-badge>
  <mk-badge tone="warning">Due soon</mk-badge>
  <mk-badge tone="danger">Overdue</mk-badge>
</template>

<script setup lang="ts">
const paid = 'success';
</script>
