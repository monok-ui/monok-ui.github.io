<template>
  <view style="display: flex; align-items: center; gap: 20px">
    <block v-for="item in spinners" :key="item.size">
      <mk-spinner :size="item.size" :label="item.label" />
    </block>
  </view>
</template>

<script setup lang="ts">
const spinners = [
  { size: 'sm', label: 'Loading comments' },
  { size: 'md', label: 'Loading messages' },
  { size: 'lg', label: 'Loading the map' },
];
</script>
