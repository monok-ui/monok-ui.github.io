<template>
  <mk-pin-input v-model="code" label="Door code" :length="4" :numeric-only="false" mask />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('');
</script>
