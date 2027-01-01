<script setup lang="ts">
import { ref } from 'vue';
import { ListIndex } from '@monok-ui/sculpted-solid/vue';

const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));
const active = ref('a');
</script>

<template>
  <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; height: 180px">
    <p style="margin: 0">Section: {{ active.toUpperCase() }}</p>
    <ListIndex
      aria-label="Contact sections"
      :items="sections"
      :active-id="active"
      style="height: 160px"
      @select="active = $event"
    />
  </div>
</template>
