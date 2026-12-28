<template>
  <mk-progress label="Uploading" :value="done" :max="8" show-value />
  <mk-button variant="surface" @press="done = (done + 1) % 9">Next file</mk-button>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const done = ref(3);
</script>
