<script setup lang="ts">
import { MkButton } from '@monok-ui/vue';

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
</script>

<template>
  <MkButton :action="save" done-label="Saved">Save changes</MkButton>
</template>
