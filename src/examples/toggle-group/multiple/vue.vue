<script setup lang="ts">
import { MkToggleGroup } from '@monok-ui/vue';

const styles = [
  { value: 'bold', label: 'B', ariaLabel: 'Bold', tag: 'strong' },
  { value: 'italic', label: 'I', ariaLabel: 'Italic', tag: 'em' },
  { value: 'underline', label: 'U', ariaLabel: 'Underline', tag: 'u' },
];
</script>

<template>
  <MkToggleGroup label="Text style" multiple :items="styles" :default-value="['bold']">
    <template #item="{ item }">
      <component :is="item.tag">{{ item.label }}</component>
    </template>
  </MkToggleGroup>
</template>
