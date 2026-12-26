<script setup lang="ts">
import { ref } from 'vue';
import { MkFileUpload } from '@monok-ui/vue';

const files = ref<File[]>([]);
</script>

<template>
  <MkFileUpload label="Attachments" :max-files="5" @change="files = $event" />
</template>
