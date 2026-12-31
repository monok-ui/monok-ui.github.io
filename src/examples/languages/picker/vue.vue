<script setup lang="ts">
import { ref } from 'vue';
import { MkCombobox, MkSelect, MonokI18nProvider } from '@monok-ui/vue';

const locales = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'ar', label: 'العربية' },
];
const locale = ref('zh-CN');
</script>

<template>
  <div style="display: grid; gap: 16px">
    <MkSelect v-model="locale" label="Language" :items="locales" />
    <MonokI18nProvider :locale="locale">
      <MkSelect aria-label="Example select" :items="locales" />
      <MkCombobox aria-label="Example combobox" :items="locales" />
    </MonokI18nProvider>
  </div>
</template>
