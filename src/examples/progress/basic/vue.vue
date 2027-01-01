<script setup lang="ts">
import { ref } from 'vue';
import { Button, Progress } from '@monok-ui/sculpted-solid/vue';

const done = ref(3);
</script>

<template>
  <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
    <Progress label="Uploading" :value="done" :max="8" :value-text="`${done} of 8 files`" style="width: 100%" />
    <Button variant="surface" @click="done = (done + 1) % 9">Next file</Button>
  </div>
</template>
