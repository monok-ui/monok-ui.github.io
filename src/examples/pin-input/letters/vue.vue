<script setup lang="ts">
import { MkPinInput } from '@monok-ui/vue';
</script>

<template>
  <MkPinInput label="Door code" :length="4" :numeric-only="false" mask />
</template>
