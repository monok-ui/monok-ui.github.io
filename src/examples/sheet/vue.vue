<script setup lang="ts">
import { MkButton, MkCheckbox, MkSheet } from '@monok-ui/vue';
</script>

<template>
  <MkSheet title="Filter tasks" side="end">
    <template #trigger><MkButton variant="surface">Filters</MkButton></template>
    <MkCheckbox label="Only tasks assigned to me" />
    <template #footer="{ close }"><MkButton @click="close">Show tasks</MkButton></template>
  </MkSheet>
</template>
