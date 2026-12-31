<script setup lang="ts">
import { ref } from 'vue';
import { MkButton, MkDialog, MkInput, MkSelect } from '@monok-ui/vue';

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
    <MkDialog
      title="Invite a teammate"
      description="They get an email with a link to this project."
      @update:open="(open: boolean) => open && (invited = '')"
    >
      <template #trigger><MkButton>Invite</MkButton></template>
      <template #default="{ close }">
        <form style="display: grid; gap: 16px" @submit.prevent="invite($event, close)">
          <MkInput label="Email" name="email" type="email" required />
          <MkSelect label="Access" name="access" :items="roles" default-value="viewer" />
          <MkButton type="submit">Send invite</MkButton>
        </form>
      </template>
    </MkDialog>
    <span role="status">{{ invited ? `Invited ${invited}` : '' }}</span>
  </div>
</template>
