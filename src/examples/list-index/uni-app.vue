<template>
  <mk-list-index aria-label="Contact sections" :items="items" :active-id="active" @select="onSelect" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const active = ref('a');
const items = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));
const onSelect = (id: string) => {
  active.value = id;
};
</script>
