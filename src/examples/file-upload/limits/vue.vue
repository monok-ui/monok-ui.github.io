<script setup lang="ts">
import { MkFileUpload } from '@monok-ui/vue';
</script>

<template>
  <MkFileUpload
    label="Profile picture"
    :accept="['.png', '.jpg']"
    :max-size="2_000_000"
    description="PNG or JPG, up to 2 MB."
  >
    Drop a picture here, or choose one
  </MkFileUpload>
</template>
