<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkCheckbox, MkInput, MkSelect, MkSwitch, MonokProvider } from '@monok-ui/vue';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];
const preset = ref('warm');
const dark = ref(false);
</script>

<template>
  <MonokProvider
    :preset="preset"
    :mode="dark ? 'dark' : 'light'"
    style="
      display: grid;
      gap: 18px;
      width: min(100%, 340px);
      padding: 24px;
      border-radius: var(--mk-solid-radius-card);
      background: var(--mk-solid-surface);
      color: var(--mk-solid-fg-primary);
    "
  >
    <MkSelect v-model="preset" label="Preset" :items="presets" />
    <MkSwitch v-model="dark" label="Dark" />
    <MkInput label="Table for" default-value="Sam" />
    <MkCheckbox label="Window seat" default-checked />
    <MkButton>Reserve</MkButton>
  </MonokProvider>
</template>
