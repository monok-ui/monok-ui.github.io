<script setup lang="ts">
import { FileUpload } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <FileUpload
    label="Profile picture"
    :accept="['.png', '.jpg']"
    :max-size="2_000_000"
    description="PNG or JPG, up to 2 MB."
  >
    Drop a picture here, or choose one
  </FileUpload>
</template>
