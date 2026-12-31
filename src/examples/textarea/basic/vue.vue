<script setup lang="ts">
import { MkTextarea } from '@monok-ui/vue';
</script>

<template>
  <MkTextarea
    label="Delivery note"
    name="note"
    :max-length="120"
    placeholder="Ring twice"
    description="The driver sees this."
  />
</template>
