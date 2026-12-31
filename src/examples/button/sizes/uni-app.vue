<template>
  <view style="display: flex; flex-wrap: wrap; gap: 12px">
    <block v-for="item in sizes" :key="item.size">
      <mk-button :size="item.size">{{ item.label }}</mk-button>
    </block>
  </view>
</template>

<script setup lang="ts">
const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
];
</script>
