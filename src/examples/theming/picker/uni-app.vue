<template>
  <mk-provider :preset="preset" :mode="dark ? 'dark' : 'light'">
    <view
      style="display: grid; gap: 18px; box-sizing: border-box; width: 100%; max-width: 340px; padding: 24px; border-radius: var(--mk-solid-radius-card); background: var(--mk-solid-surface); color: var(--mk-solid-fg-primary)"
    >
      <view><mk-select v-model="preset" label="Preset" :items="presets" /></view>
      <mk-switch v-model="dark" label="Dark" />
      <mk-input v-model="name" label="Table for" />
      <mk-checkbox v-model="windowSeat" label="Window seat" />
      <mk-button>Reserve</mk-button>
    </view>
  </mk-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];
const preset = ref<'crisp' | 'matte' | 'warm'>('warm');
const dark = ref(false);
const name = ref('Sam');
const windowSeat = ref(true);
</script>
