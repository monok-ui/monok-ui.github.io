<template>
  <view>
    Deployed
    <mk-tooltip :content="deployedAt" side="bottom"><text>20 minutes ago</text></mk-tooltip>
    by Dana.
  </view>
</template>

<script setup lang="ts">
const deployedAt = '26 December 2026, 14:05 UTC';
</script>
