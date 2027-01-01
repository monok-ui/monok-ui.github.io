<template>
  <mk-empty-state
    title="No projects yet"
    description="Projects keep the files and people of one job together."
    :heading-level="2"
  >
    <template #icon><image :src="folder" style="width: 24px; height: 24px" /></template>
    <template #action><mk-button @press="create">New project</mk-button></template>
  </mk-empty-state>
</template>

<script setup lang="ts">
const folder = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#7c8493" stroke-width="1.6"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>'
)}`;
const create = () => console.log('New project');
</script>
