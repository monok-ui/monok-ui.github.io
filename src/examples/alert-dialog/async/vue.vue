<script setup lang="ts">
import { AlertDialog, Button, toast, Toaster } from '@monok-ui/sculpted-solid/vue';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));
const leave = async () => {
  await leaveTeam();
  toast('You left the team');
};
</script>

<template>
  <AlertDialog
    title="Leave the design team?"
    description="You need a new invitation to come back."
    confirm-label="Leave"
    :action="leave"
    :on-error="() => toast.error('That did not work. Try again.')"
  >
    <template #trigger><Button variant="surface">Leave team</Button></template>
  </AlertDialog>
  <Toaster />
</template>
