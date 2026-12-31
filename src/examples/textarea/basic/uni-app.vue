<template>
  <mk-textarea
    v-model="note"
    label="Delivery note"
    :max-length="120"
    placeholder="Ring twice"
    description="The driver sees this."
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const note = ref('');
</script>
