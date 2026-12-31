<template>
  <view style="display: flex; flex-wrap: wrap; gap: 12px">
    <mk-button variant="surface" @press="toast.success('Payment received')">Success</mk-button>
    <mk-button variant="surface" @press="fail">Error</mk-button>
    <mk-button variant="surface" @press="toast.info('A new version is ready')">Info</mk-button>
  </view>
  <mk-toaster />
</template>

<script setup lang="ts">
import { toast } from '@monok-ui/mp/sfc/toast';

const fail = () => toast.error('Payment failed', { description: 'The card was declined.' });
</script>
