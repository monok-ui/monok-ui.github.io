<script setup lang="ts">
import { MkFab, type VueFabItem } from '@monok-ui/vue';

const items: VueFabItem[] = [
  { id: 'note', label: 'Note', onSelect: () => console.log('note') },
  { id: 'photo', label: 'Photo', onSelect: () => console.log('photo') },
];
</script>

<template>
  <MkFab label="Create" :items="items" />
</template>
