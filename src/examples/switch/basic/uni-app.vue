<template>
  <mk-switch v-model="on" label="Quiet hours" description="No alerts from 22:00 to 07:00" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const on = ref<boolean>(true);
</script>
