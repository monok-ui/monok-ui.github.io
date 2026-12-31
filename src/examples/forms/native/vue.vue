<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkCheckbox, MkInput, MkSelect, MkSwitch } from '@monok-ui/vue';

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
    <MkInput label="Name" name="name" required />
    <MkSelect label="Topic" name="topic" :items="topics" default-value="bug" />
    <MkSwitch label="Reply by email" name="reply" default-checked />
    <MkCheckbox label="I read the help page" name="read" required />
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <MkButton type="submit">Send</MkButton>
      <MkButton type="reset" variant="ghost">Reset</MkButton>
    </div>
    <output style="white-space: pre-wrap">{{ sent }}</output>
  </form>
</template>
