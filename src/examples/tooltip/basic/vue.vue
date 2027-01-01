<script setup lang="ts">
import { ref } from 'vue';
import { Button, Tooltip } from '@monok-ui/sculpted-solid/vue';

const starred = ref(false);
</script>

<template>
  <Tooltip :content="starred ? 'Remove from favorites' : 'Add to favorites'">
    <Button
      variant="surface"
      aria-label="Favorite"
      :aria-pressed="starred"
      @press="starred = !starred"
    >
      {{ starred ? '★' : '☆' }}
    </Button>
  </Tooltip>
</template>
