<template>
  <view style="display: flex; align-items: center; gap: 12px">
    <mk-avatar name="Ada Lovelace" size="sm" />
    <mk-avatar name="Grace Hopper" :src="src" />
    <mk-avatar name="Alan Turing" size="lg" />
  </view>
</template>

<script setup lang="ts">
const src = '/avatar.svg';
</script>
