<template>
  <view style="display: flex; flex-wrap: wrap; gap: 12px">
    <view v-for="side in sides" :key="side">
      <mk-popover :side="side" align="center" :label="side">
        <template #trigger><mk-button variant="surface">{{ side }}</mk-button></template>
        <text>Opens on the {{ side }}, or the opposite side when there is no room.</text>
      </mk-popover>
    </view>
  </view>
</template>

<script setup lang="ts">
const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>
