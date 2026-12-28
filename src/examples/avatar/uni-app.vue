<template>
  <mk-avatar name="Ada Lovelace" size="sm" />
  <mk-avatar name="Grace Hopper" :src="src" />
  <mk-avatar name="Alan Turing" size="lg" />
</template>

<script setup lang="ts">
const src = 'https://example.com/grace.jpg';
</script>
