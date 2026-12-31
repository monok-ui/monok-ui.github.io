<script setup lang="ts">
import { MkButton, MkEmptyState } from '@monok-ui/vue';
</script>

<template>
  <MkEmptyState
    title="No projects yet"
    description="Projects keep the files and people of one job together."
    :heading-level="2"
  >
    <template #icon>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    </template>
    <template #action><MkButton>New project</MkButton></template>
  </MkEmptyState>
</template>
