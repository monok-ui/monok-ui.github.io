<template>
  <view><mk-button variant="surface" @press="start">Upload files</mk-button></view>
  <mk-toaster />
</template>

<script setup lang="ts">
import { toast } from '@monok-ui/mp/sfc/toast';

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
