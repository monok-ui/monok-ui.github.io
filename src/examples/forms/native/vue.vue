<script setup lang="ts">
import { ref } from 'vue';
import { Button, Checkbox, Input, Select, Switch } from '@monok-ui/sculpted-solid/vue';

const topics = [
  { value: 'billing', label: 'Billing' },
  { value: 'bug', label: 'Something is broken' },
];
const sent = ref('');
const send = (event: Event) => {
  const data = new FormData(event.currentTarget as HTMLFormElement);
  sent.value = JSON.stringify(Object.fromEntries(data), null, 2);
};
</script>

<template>
  <form style="display: grid; gap: 16px" @submit.prevent="send" @reset="sent = ''">
    <Input label="Name" name="name" required />
    <Select label="Topic" name="topic" :items="topics" default-value="bug" />
    <Switch label="Reply by email" name="reply" default-checked />
    <Checkbox label="I read the help page" name="read" required />
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <Button type="submit">Send</Button>
      <Button type="reset" variant="ghost">Reset</Button>
    </div>
    <output style="white-space: pre-wrap">{{ sent }}</output>
  </form>
</template>
