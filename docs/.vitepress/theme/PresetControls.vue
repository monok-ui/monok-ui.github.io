<script setup lang="ts">
import { onMounted, ref } from 'vue';

const presets = ['crisp', 'matte', 'warm'] as const;
type Preset = (typeof presets)[number];

const preset = ref<Preset>('crisp');
const dir = ref<'ltr' | 'rtl'>('ltr');

function setPreset(next: Preset) {
  preset.value = next;
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-mk-design', 'solid');
    document.documentElement.setAttribute('data-mk-preset', next);
    window.localStorage.setItem('mk-docs-preset', next);
  }
}

function toggleDir() {
  const next = dir.value === 'ltr' ? 'rtl' : 'ltr';
  dir.value = next;
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('dir', next);
    window.localStorage.setItem('mk-docs-dir', next);
  }
}

onMounted(() => {
  const savedPreset = window.localStorage.getItem('mk-docs-preset');
  if (savedPreset === 'crisp' || savedPreset === 'matte' || savedPreset === 'warm') {
    preset.value = savedPreset;
  }
  const savedDir = window.localStorage.getItem('mk-docs-dir');
  if (savedDir === 'ltr' || savedDir === 'rtl') {
    dir.value = savedDir;
  }
});
</script>

<template>
  <div class="mk-nav-controls" role="group" aria-label="Design preset and text direction">
    <div class="mk-preset-group">
      <button
        v-for="item in presets"
        :key="item"
        type="button"
        class="mk-pill-btn"
        :aria-pressed="preset === item"
        @click="setPreset(item)"
      >
        {{ item }}
      </button>
    </div>
    <button
      type="button"
      class="mk-pill-btn mk-dir-btn"
      :aria-pressed="dir === 'rtl'"
      :title="`Switch direction (current: ${dir.toUpperCase()})`"
      @click="toggleDir"
    >
      {{ dir.toUpperCase() }}
    </button>
  </div>
</template>
