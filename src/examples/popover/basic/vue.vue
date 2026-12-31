<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkInput, MkPopover } from '@monok-ui/vue';

const name = ref('Untitled');
const rename = (event: Event, close: () => void) => {
  const data = new FormData(event.currentTarget as HTMLFormElement);
  name.value = String(data.get('name')) || 'Untitled';
  close();
};
</script>

<template>
  <MkPopover aria-label="Rename file">
    <template #trigger><MkButton variant="surface">Rename “{{ name }}”</MkButton></template>
    <template #default="{ close }">
      <form style="display: grid; gap: 16px; width: 240px" @submit.prevent="rename($event, close)">
        <MkInput label="File name" name="name" :default-value="name" />
        <MkButton type="submit">Rename</MkButton>
      </form>
    </template>
  </MkPopover>
</template>
