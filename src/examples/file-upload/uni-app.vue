<template>
  <mk-file-upload
    label="Attachments"
    :max-files="5"
    :pick="pick"
    :description="count > 0 ? `${count} of 5 files` : 'Up to five files.'"
    @change="onChange"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
// Needed in apps; H5 uses the file dialog and WeChat uses files from chats.
const pick = async () => [{ path: '/tmp/receipt.pdf', name: 'receipt.pdf', size: 24576 }];
const onChange = (files: unknown[]) => {
  count.value = files.length;
};
</script>
