<script setup lang="ts">
import { ref } from 'vue';
import { MkAlertDialog, MkButton } from '@monok-ui/vue';

const deleted = ref(false);
</script>

<template>
  <MkAlertDialog
    title="Delete this project?"
    description="Its 14 files go too. This cannot be undone."
    confirm-label="Delete"
    destructive
    @confirm="deleted = true"
  >
    <template #trigger>
      <MkButton variant="surface" :disabled="deleted">
        {{ deleted ? 'Project deleted' : 'Delete project' }}
      </MkButton>
    </template>
  </MkAlertDialog>
</template>
