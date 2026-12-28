<template>
  <mk-skeleton :loading="loading" avatar :rows="2">
    <mk-avatar name="Ada Lovelace" />
    <text>Ada Lovelace joined the team.</text>
  </mk-skeleton>
  <mk-button variant="surface" @press="loading = !loading">
    {{ loading ? 'Finish loading' : 'Load again' }}
  </mk-button>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(true);
</script>
