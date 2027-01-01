<script setup lang="ts">
import { ToggleGroup } from '@monok-ui/sculpted-solid/vue';

const styles = [
  { value: 'bold', label: 'B', ariaLabel: 'Bold', tag: 'strong' },
  { value: 'italic', label: 'I', ariaLabel: 'Italic', tag: 'em' },
  { value: 'underline', label: 'U', ariaLabel: 'Underline', tag: 'u' },
];
</script>

<template>
  <ToggleGroup label="Text style" multiple :items="styles" :default-value="['bold']">
    <template #item="{ item }">
      <component :is="item.tag">{{ item.label }}</component>
    </template>
  </ToggleGroup>
</template>
