<template>
  <mk-popover v-model:open="open" label="Rename file">
    <template #trigger><mk-button variant="surface">Rename “{{ name }}”</mk-button></template>
    <view style="display: grid; gap: 16px; width: 240px">
      <mk-input v-model="draft" label="File name" @confirm="rename" />
      <mk-button @press="rename">Rename</mk-button>
    </view>
  </mk-popover>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const open = ref(false);
const name = ref('Untitled');
const draft = ref('');
watch(open, (next) => {
  if (next) draft.value = name.value;
});
const rename = () => {
  name.value = draft.value || 'Untitled';
  open.value = false;
};
</script>
