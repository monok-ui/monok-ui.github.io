<script setup lang="ts">
import { MkButton, toast } from '@monok-ui/vue';

const upload = () =>
  new Promise<{ files: number }>((resolve) => setTimeout(() => resolve({ files: 3 }), 1500));
const start = () => {
  void toast.promise(upload(), {
    loading: 'Uploading',
    success: (result) => `${result.files} files uploaded`,
    error: 'Upload failed',
  });
};
</script>

<template>
  <MkButton variant="surface" @click="start">Upload files</MkButton>
</template>
