<script setup lang="ts">
import { ref } from 'vue';
import { AlertDialog, Button } from '@monok-ui/sculpted-solid/vue';

const deleted = ref(false);
</script>

<template>
  <AlertDialog
    title="Delete this project?"
    description="Its 14 files go too. This cannot be undone."
    confirm-label="Delete"
    destructive
    @confirm="deleted = true"
  >
    <template #trigger>
      <Button variant="surface" :disabled="deleted">
        {{ deleted ? 'Project deleted' : 'Delete project' }}
      </Button>
    </template>
  </AlertDialog>
</template>
