<template>
  <view style="display: grid; gap: 12px; width: 100%">
    <mk-toolbar aria-label="Formatting" :items="items" @select="run" />
    <text>Last action: {{ last }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const bold = ref(true);
const italic = ref(false);
const last = ref('Bold');
const items = computed(() => [
  [
    { id: 'bold', label: 'Bold', pressed: bold.value, onSelect: () => (bold.value = !bold.value) },
    { id: 'italic', label: 'Italic', pressed: italic.value, onSelect: () => (italic.value = !italic.value) },
  ],
  'spacer' as const,
  [{ id: 'share', label: 'Share' }],
]);
const run = (id: string) => {
  last.value = id;
};
</script>
