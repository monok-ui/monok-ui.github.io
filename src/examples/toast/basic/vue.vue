<script setup lang="ts">
import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/vue';

function archive() {
  toast('Message archived', {
    action: { label: 'Undo', onClick: () => toast.success('Message restored') },
  });
}
</script>

<template>
  <Button @click="archive">Archive message</Button>
  <Toaster />
</template>
