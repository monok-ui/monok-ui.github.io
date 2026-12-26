<script setup lang="ts">
import { MkProgress } from '@monok-ui/vue';
</script>

<template>
  <MkProgress label="Uploading" :value="3" :max="8" value-text="3 of 8 files" />
</template>
