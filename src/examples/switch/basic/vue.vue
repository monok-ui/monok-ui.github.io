<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from '@monok-ui/sculpted-solid/vue';

const on = ref<boolean>(true);
</script>

<template>
  <Switch v-model="on" label="Quiet hours" description="No alerts from 22:00 to 07:00" />
</template>
