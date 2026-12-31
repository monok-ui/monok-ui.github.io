<template>
  <mk-empty-state
    title="No projects yet"
    description="Projects keep the files and people of one job together."
    :heading-level="2"
  >
    <template #action><mk-button @press="create">New project</mk-button></template>
  </mk-empty-state>
</template>

<script setup lang="ts">
const create = () => console.log('New project');
</script>
