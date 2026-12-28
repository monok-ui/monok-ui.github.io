<script setup lang="ts">
import { MkAlertDialog, MkButton } from '@monok-ui/vue';

const remove = async () => {
  await fetch('/api/projects/14', { method: 'DELETE' });
};
</script>

<template>
  <MkAlertDialog
    title="Delete this project?"
    description="Its 14 files go too. This cannot be undone."
    confirm-label="Delete"
    destructive
    :action="remove"
  >
    <template #trigger><MkButton variant="surface">Delete project</MkButton></template>
  </MkAlertDialog>
</template>
