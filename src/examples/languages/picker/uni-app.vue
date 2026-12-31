<template>
  <view style="display: grid; gap: 16px">
    <view><mk-select v-model="locale" label="Language" :items="locales" /></view>
    <mk-provider :locale="locale">
      <view style="display: grid; gap: 16px">
        <view><mk-select aria-label="Example select" :items="locales" /></view>
        <view><mk-combobox aria-label="Example combobox" :items="locales" /></view>
      </view>
    </mk-provider>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const locale = ref('zh-CN');
const locales = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'ar', label: 'العربية' },
];
</script>
