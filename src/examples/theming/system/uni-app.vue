<template>
  <mk-provider preset="matte" :mode="mode"><slot /></mk-provider>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue';

// Browsers and WeChat only report a theme once manifest.json turns on `darkmode` for them.
const { osTheme, theme } = uni.getSystemInfoSync();
const mode = ref<'light' | 'dark'>((osTheme ?? theme) === 'dark' ? 'dark' : 'light');
const follow = (event: { theme: 'light' | 'dark' }) => {
  mode.value = event.theme;
};
uni.onThemeChange(follow);
onUnmounted(() => uni.offThemeChange(follow));
</script>
