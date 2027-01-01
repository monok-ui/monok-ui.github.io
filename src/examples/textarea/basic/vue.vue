<script setup lang="ts">
import { Textarea } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <Textarea
    label="Delivery note"
    name="note"
    :max-length="120"
    placeholder="Ring twice"
    description="The driver sees this."
  />
</template>
