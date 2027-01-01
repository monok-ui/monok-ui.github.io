<script setup lang="ts">
import { ref } from 'vue';
import { MkAvatar, MkButton, MkSkeleton } from '@monok-ui/vue';

const loading = ref(true);
</script>

<template>
  <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
    <div :aria-busy="loading" style="display: flex; align-items: center; gap: 12px; min-height: 48px">
      <template v-if="loading">
        <MkSkeleton shape="circle" :width="40" :height="40" />
        <MkSkeleton shape="text" :lines="2" :width="160" />
      </template>
      <template v-else>
        <MkAvatar name="Ada Lovelace" />
        <span>Ada Lovelace joined the team.</span>
      </template>
    </div>
    <MkButton variant="surface" @press="loading = !loading">
      {{ loading ? 'Finish loading' : 'Load again' }}
    </MkButton>
  </div>
</template>
