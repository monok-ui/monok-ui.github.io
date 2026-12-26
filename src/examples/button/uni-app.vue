<template>
  <mk-button :action="save" done-label="Saved">Save changes</mk-button>
</template>

<script setup lang="ts">
const save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
</script>
