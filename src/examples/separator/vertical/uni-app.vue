<template>
  <view style="display: flex; gap: 12px">
    <text>{{ photos }} photos</text>
    <mk-separator orientation="vertical" />
    <text>{{ videos }} videos</text>
  </view>
</template>

<script setup lang="ts">
const photos = 12;
const videos = 3;
</script>
