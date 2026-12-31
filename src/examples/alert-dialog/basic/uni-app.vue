<template>
  <mk-alert-dialog
    title="Delete this project?"
    description="Its 14 files go too. This cannot be undone."
    confirm-label="Delete"
    destructive
    @confirm="deleted = true"
  >
    <template #trigger>
      <mk-button variant="surface" :disabled="deleted">
        {{ deleted ? 'Project deleted' : 'Delete project' }}
      </mk-button>
    </template>
  </mk-alert-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const deleted = ref(false);
</script>
