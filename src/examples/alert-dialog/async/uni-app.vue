<template>
  <mk-alert-dialog
    title="Leave the design team?"
    description="You need a new invitation to come back."
    confirm-label="Leave"
    :action="leave"
    @error="toast.error('That did not work. Try again.')"
  >
    <template #trigger><mk-button variant="surface">Leave team</mk-button></template>
  </mk-alert-dialog>
  <mk-toaster />
</template>

<script setup lang="ts">
import { toast } from '@monok-ui/mp/sfc/toast';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));
const leave = async () => {
  await leaveTeam();
  toast('You left the team');
};
</script>
