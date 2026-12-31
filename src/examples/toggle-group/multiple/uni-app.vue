<template>
  <mk-toggle-group v-model="chosen" label="Text style" multiple :items="styles" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const chosen = ref(['bold']);
const styles = [
  { value: 'bold', label: 'Bold' },
  { value: 'italic', label: 'Italic' },
  { value: 'underline', label: 'Underline' },
];
</script>
