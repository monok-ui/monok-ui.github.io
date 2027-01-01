<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkTooltip } from '@monok-ui/vue';

const starred = ref(false);
</script>

<template>
  <MkTooltip :content="starred ? 'Remove from favorites' : 'Add to favorites'">
    <MkButton
      variant="surface"
      aria-label="Favorite"
      :aria-pressed="starred"
      @press="starred = !starred"
    >
      {{ starred ? '★' : '☆' }}
    </MkButton>
  </MkTooltip>
</template>
