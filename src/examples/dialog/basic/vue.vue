<script setup lang="ts">
import { ref } from 'vue';
import { Button, Dialog, Input, Select } from '@monok-ui/sculpted-solid/vue';

const roles = [
  { value: 'viewer', label: 'Can view' },
  { value: 'editor', label: 'Can edit' },
];
const invited = ref('');
const invite = (event: Event, close: () => void) => {
  invited.value = String(new FormData(event.currentTarget as HTMLFormElement).get('email'));
  close();
};
</script>

<template>
  <div style="display: grid; gap: 16px; justify-items: center">
    <Dialog
      title="Invite a teammate"
      description="They get an email with a link to this project."
      @update:open="(open: boolean) => open && (invited = '')"
    >
      <template #trigger><Button>Invite</Button></template>
      <template #default="{ close }">
        <form style="display: grid; gap: 16px" @submit.prevent="invite($event, close)">
          <Input label="Email" name="email" type="email" required />
          <Select label="Access" name="access" :items="roles" default-value="viewer" />
          <Button type="submit">Send invite</Button>
        </form>
      </template>
    </Dialog>
    <span role="status">{{ invited ? `Invited ${invited}` : '' }}</span>
  </div>
</template>
