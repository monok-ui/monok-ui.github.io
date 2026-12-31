<template>
  <view style="display: flex; flex-wrap: wrap; gap: 8px">
    <block v-for="item in badges" :key="item.tone">
      <mk-badge :tone="item.tone">{{ item.label }}</mk-badge>
    </block>
  </view>
</template>

<script setup lang="ts">
const badges = [
  { tone: 'neutral', label: 'Draft' },
  { tone: 'accent', label: 'New' },
  { tone: 'success', label: 'Paid' },
  { tone: 'warning', label: 'Due soon' },
  { tone: 'danger', label: 'Overdue' },
];
</script>
