<script setup lang="ts">
import { ref } from 'vue';
import { Fab, type VueFabItem } from '@monok-ui/sculpted-solid/vue';

const last = ref('None yet');
const items: VueFabItem[] = [
  { id: 'note', label: 'Note', onSelect: () => (last.value = 'Note') },
  { id: 'photo', label: 'Photo', onSelect: () => (last.value = 'Photo') },
];
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; min-height: 150px">
    <Fab label="New draft" extended @press="last = 'New draft'" />
    <Fab label="Create" :items="items">
      <template #item-icon="{ item }">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <template v-if="item.id === 'note'">
            <path d="M4 2.5h6l2.5 2.5v8.5H4z" />
            <path d="M10 2.5V5h2.5" />
          </template>
          <template v-else>
            <rect x="2" y="3" width="12" height="10" rx="2" />
            <circle cx="5.5" cy="6.5" r="1" />
            <path d="m2.5 11.5 3.5-3 2.5 2 2-1.5 3 2.5" />
          </template>
        </svg>
      </template>
    </Fab>
    <span style="font-size: 13px">Last action: {{ last }}</span>
  </div>
</template>
