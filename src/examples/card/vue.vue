<script setup lang="ts">
import { MkBadge, MkButton, MkCard } from '@monok-ui/vue';
</script>

<template>
  <MkCard title="Team plan" description="Renews on 1 February" :heading-level="2">
    <template #actions><MkBadge tone="success">Active</MkBadge></template>
    Eight of ten seats are in use.
    <template #footer><MkButton variant="surface">Change plan</MkButton></template>
  </MkCard>
</template>
