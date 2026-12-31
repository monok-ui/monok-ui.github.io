<script setup lang="ts">
import { MkAvatar, MkHoverCard } from '@monok-ui/vue';
</script>

<template>
  <p>
    Reviewed by
    <MkHoverCard>
      <template #trigger><a href="/components/avatar/">Ada Lovelace</a></template>
      <div style="display: flex; gap: 12px">
        <MkAvatar name="Ada Lovelace" />
        <div>
          <strong>Ada Lovelace</strong>
          <div>Mathematician, London. Wrote 38 reviews this year.</div>
        </div>
      </div>
    </MkHoverCard>
  </p>
</template>
