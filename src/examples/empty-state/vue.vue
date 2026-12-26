<script setup lang="ts">
import { MkButton, MkEmptyState } from '@monok-ui/vue';
</script>

<template>
  <MkEmptyState title="No projects yet" description="Projects keep the files and people of one job together." :heading-level="2">
    <template #action><MkButton>New project</MkButton></template>
  </MkEmptyState>
</template>
