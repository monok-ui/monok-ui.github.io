<script setup lang="ts">
import { onMounted, ref } from 'vue';

const themes = [
  { id: 'crisp', label: 'Crisp', swatch: '#0062D6' },
  { id: 'matte', label: 'Matte', swatch: '#1D54D4' },
  { id: 'warm', label: 'Warm', swatch: '#C4341E' },
] as const;
type ThemeId = (typeof themes)[number]['id'];

const theme = ref<ThemeId>('crisp');
const dir = ref<'ltr' | 'rtl'>('ltr');

function setTheme(next: ThemeId) {
  theme.value = next;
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
  const saved = window.localStorage.getItem('mk-docs-preset');
  if (saved === 'crisp' || saved === 'matte' || saved === 'warm') {
    theme.value = saved;
  }
  const savedDir = window.localStorage.getItem('mk-docs-dir');
  if (savedDir === 'ltr' || savedDir === 'rtl') {
    dir.value = savedDir;
  }
});
</script>

<template>
  <div class="mk-nav-controls" role="group" aria-label="Color theme and text direction">
    <div class="mk-preset-group" role="radiogroup" aria-label="Sculpted Solid color theme">
      <button
        v-for="item in themes"
        :key="item.id"
        type="button"
        role="radio"
        class="mk-pill-btn"
        :aria-checked="theme === item.id"
        :title="`Theme: ${item.label} (Sculpted Solid)`"
        @click="setTheme(item.id)"
      >
        <span class="mk-theme-dot" :style="{ backgroundColor: item.swatch }" aria-hidden="true" />
        {{ item.label }}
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
