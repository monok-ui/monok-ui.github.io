<script setup lang="ts">
import { ref } from 'vue';
import { MkSwitch } from '@monok-ui/vue';

const on = ref<boolean>(true);
</script>

<template>
  <MkSwitch v-model="on" label="Quiet hours" description="No alerts from 22:00 to 07:00" />
</template>
