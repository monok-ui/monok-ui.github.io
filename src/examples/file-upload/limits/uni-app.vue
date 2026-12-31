<template>
  <mk-file-upload
    label="Profile picture"
    :accept="accept"
    :max-size="2000000"
    description="PNG or JPG, up to 2 MB."
  >
    <text>Choose a picture</text>
  </mk-file-upload>
</template>

<script setup lang="ts">
const accept = ['.png', '.jpg'];
</script>
