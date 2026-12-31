<script setup lang="ts">
import { MkAlertDialog, MkButton, MkToaster, toast } from '@monok-ui/vue';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));
const leave = async () => {
  await leaveTeam();
  toast('You left the team');
};
</script>

<template>
  <MkAlertDialog
    title="Leave the design team?"
    description="You need a new invitation to come back."
    confirm-label="Leave"
    :action="leave"
    :on-error="() => toast.error('That did not work. Try again.')"
  >
    <template #trigger><MkButton variant="surface">Leave team</MkButton></template>
  </MkAlertDialog>
  <MkToaster />
</template>
