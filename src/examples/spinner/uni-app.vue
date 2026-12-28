<template>
  <mk-spinner size="sm" :label="label" />
  <mk-spinner label="Loading messages" />
  <mk-spinner size="lg" label="Loading the map" />
</template>

<script setup lang="ts">
const label = 'Loading comments';
</script>
