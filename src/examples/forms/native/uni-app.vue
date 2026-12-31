<template>
  <form @submit="submit" @reset="reset">
    <view style="display: grid; gap: 16px">
      <mk-input v-model="name" label="Name" name="name" />
      <view><mk-select v-model="topic" label="Topic" :items="topics" /></view>
      <mk-switch v-model="reply" label="Reply by email" />
      <mk-checkbox v-model="read" label="I read the help page" />
      <view style="display: flex; flex-wrap: wrap; gap: 12px">
        <mk-button form-type="submit" :disabled="!name || !read">Send</mk-button>
        <mk-button form-type="reset" variant="ghost">Reset</mk-button>
      </view>
      <view role="status" style="white-space: pre-wrap">{{ sent }}</view>
    </view>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const topics = [
  { value: 'billing', label: 'Billing' },
  { value: 'bug', label: 'Something is broken' },
];
const name = ref('');
const topic = ref('bug');
const reply = ref(true);
const read = ref(false);
const sent = ref('');
// The event holds the fields with a `name`. The others have none, so their values are added here.
const submit = (event: { detail: { value: { name: string } } }) => {
  const values = { ...event.detail.value, topic: topic.value, reply: reply.value, read: read.value };
  sent.value = JSON.stringify(values, null, 2);
};
const reset = () => {
  name.value = '';
  topic.value = 'bug';
  reply.value = true;
  read.value = false;
  sent.value = '';
};
</script>
