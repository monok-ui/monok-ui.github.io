<script setup lang="ts">
import { Button } from '@monok-ui/sculpted-solid/vue';

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
</script>

<template>
  <Button :action="save" done-label="Saved">Save changes</Button>
</template>
