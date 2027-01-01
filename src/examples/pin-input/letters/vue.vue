<script setup lang="ts">
import { PinInput } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <PinInput label="Door code" :length="4" :numeric-only="false" mask />
</template>
