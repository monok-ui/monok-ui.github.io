<script setup lang="ts">
import { ref } from 'vue';
import { Button, Tip } from '@monok-ui/sculpted-solid/vue';

const open = ref(true);
const actions = [{ id: 'dismiss', label: 'Dismiss', onSelect: () => (open.value = false) }];
</script>

<template>
  <div v-if="open" style="max-width: 280px">
    <Tip
      v-model:open="open"
      inline
      title="Pin frequent lists"
      description="Drag a list to the top of the sidebar to keep it in view."
      :actions="actions"
    >
      <template #icon>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 2.5v3m0 9v3M2.5 10h3m9 0h3m-2.8-5.2-2.1 2.1M7.4 12.6l-2.1 2.1m0-9.9 2.1 2.1m5.2 5.2 2.1 2.1" />
        </svg>
      </template>
    </Tip>
  </div>
  <Button v-else variant="surface" @click="open = true">Show tip again</Button>
</template>
