<script setup lang="ts">
import { ref } from 'vue';
import { MkFileUpload } from '@monok-ui/vue';

const files = ref<File[]>([]);
</script>

<template>
  <MkFileUpload
    label="Attachments"
    :max-files="5"
    :description="files.length > 0 ? `${files.length} of 5 files` : 'Up to five files.'"
    @change="files = $event"
  />
</template>
