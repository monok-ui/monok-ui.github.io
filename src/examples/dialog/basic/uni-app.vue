<template>
  <view style="display: grid; gap: 16px; justify-items: center">
    <view>
      <mk-dialog
        v-model:open="open"
        title="Invite a teammate"
        description="They get an email with a link to this project."
        @open-change="onOpenChange"
      >
        <template #trigger><mk-button>Invite</mk-button></template>
        <view style="display: grid; gap: 16px">
          <mk-input v-model="email" label="Email" />
          <view><mk-select v-model="access" label="Access" :items="roles" /></view>
        </view>
        <template #footer><mk-button :disabled="!email" @press="send">Send invite</mk-button></template>
      </mk-dialog>
    </view>
    <text v-if="invited" role="status">Invited {{ invited }}</text>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const roles = [
  { value: 'viewer', label: 'Can view' },
  { value: 'editor', label: 'Can edit' },
];
const open = ref(false);
const email = ref('');
const access = ref('viewer');
const invited = ref('');
const onOpenChange = (next: boolean) => {
  if (!next) return;
  email.value = '';
  access.value = 'viewer';
  invited.value = '';
};
const send = () => {
  invited.value = email.value;
  open.value = false;
};
</script>
