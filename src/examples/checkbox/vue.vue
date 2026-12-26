<script setup lang="ts">
import { ref } from 'vue';
import { MkCheckbox } from '@monok-ui/vue';

const on = ref<boolean | 'indeterminate'>(true);
</script>

<template>
  <MkCheckbox v-model="on" label="Email me product updates" description="About once a month." />
</template>
