<script setup lang="ts">
import { MkButton, MkToaster, toast } from '@monok-ui/vue';

function archive() {
  toast('Message archived', {
    action: { label: 'Undo', onClick: () => toast.success('Message restored') },
  });
}
</script>

<template>
  <MkButton @click="archive">Archive message</MkButton>
  <MkToaster />
</template>
