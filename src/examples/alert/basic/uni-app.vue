<template>
  <view style="display: grid; gap: 12px">
    <mk-alert title="Payment failed" tone="danger">
      The bank declined the card that ends in 4242.
      <template #action><mk-button variant="surface" size="sm" @press="update">Update card</mk-button></template>
    </mk-alert>
    <mk-alert title="Your trial ends on Friday" tone="warning" />
    <mk-alert title="Backups run every night at two" />
  </view>
</template>

<script setup lang="ts">
const update = () => console.log('Update card');
</script>
