<script setup lang="ts">
import { Avatar, HoverCard } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <p>
    Reviewed by
    <HoverCard>
      <template #trigger><a href="/market/avatar/">Ada Lovelace</a></template>
      <div style="display: flex; gap: 12px">
        <Avatar name="Ada Lovelace" />
        <div>
          <strong>Ada Lovelace</strong>
          <div>Mathematician, London. Wrote 38 reviews this year.</div>
        </div>
      </div>
    </HoverCard>
  </p>
</template>
