<template>
  <mk-button @press="archive">Archive message</mk-button>
  <mk-toaster />
</template>

<script setup lang="ts">
import { toast } from '@monok-ui/mp/sfc/toast';

function archive() {
  toast('Message archived', {
    action: { label: 'Undo', onClick: () => toast.success('Message restored') },
  });
}
</script>
