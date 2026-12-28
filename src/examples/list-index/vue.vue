<script setup lang="ts">
import { ref } from 'vue';
import { MkListIndex, type VueListIndexItem } from '@monok-ui/vue';

const active = ref('a');
const items: VueListIndexItem[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));
</script>

<template>
  <MkListIndex aria-label="Contact sections" :items="items" :active-id="active" @select="active = $event" />
</template>
