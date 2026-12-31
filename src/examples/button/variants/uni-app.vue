<template>
  <view style="display: flex; flex-wrap: wrap; gap: 12px">
    <block v-for="item in variants" :key="item.variant">
      <mk-button :variant="item.variant">{{ item.label }}</mk-button>
    </block>
  </view>
</template>

<script setup lang="ts">
const variants = [
  { variant: 'primary', label: 'Publish' },
  { variant: 'ink', label: 'Invite' },
  { variant: 'surface', label: 'Preview' },
  { variant: 'ghost', label: 'Discard' },
  { variant: 'danger', label: 'Delete' },
];
</script>
