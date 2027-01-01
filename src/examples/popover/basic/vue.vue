<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input, Popover } from '@monok-ui/sculpted-solid/vue';

const name = ref('Untitled');
const rename = (event: Event, close: () => void) => {
  const data = new FormData(event.currentTarget as HTMLFormElement);
  name.value = String(data.get('name')) || 'Untitled';
  close();
};
</script>

<template>
  <Popover aria-label="Rename file">
    <template #trigger><Button variant="surface">Rename “{{ name }}”</Button></template>
    <template #default="{ close }">
      <form style="display: grid; gap: 16px; width: 240px" @submit.prevent="rename($event, close)">
        <Input label="File name" name="name" :default-value="name" />
        <Button type="submit">Rename</Button>
      </form>
    </template>
  </Popover>
</template>
