<template>
  <mk-tooltip :content="starred ? 'Remove from favorites' : 'Add to favorites'">
    <mk-button variant="surface" aria-label="Favorite" @press="starred = !starred">
      {{ starred ? '★' : '☆' }}
    </mk-button>
  </mk-tooltip>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const starred = ref(false);
</script>
