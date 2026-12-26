<template>
  <mk-checkbox v-model="on" label="Email me product updates" description="About once a month." />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const on = ref<boolean | 'indeterminate'>(true);
</script>
