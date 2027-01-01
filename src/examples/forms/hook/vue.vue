<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from 'vue';
import { useForm } from 'vee-validate';
import { Button, Input, Select } from '@monok-ui/sculpted-solid/vue';

const teams = [
  { value: 'design', label: 'Design' },
  { value: 'sales', label: 'Sales' },
];
const { defineField, errors, handleSubmit, submitCount } = useForm({
  initialValues: { email: '', team: '' },
  validationSchema: {
    email: (value: string) => Boolean(value) || 'Enter an email address',
    team: (value: string) => Boolean(value) || 'Choose a team',
  },
});
const afterSubmit = () => ({ validateOnModelUpdate: submitCount.value > 0 });
const [email] = defineField('email', afterSubmit);
const [team] = defineField('team', afterSubmit);

const form = useTemplateRef('form');
const joined = ref(false);
const join = handleSubmit(
  () => {
    joined.value = true;
  },
  async () => {
    joined.value = false;
    await nextTick();
    form.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }
);
</script>

<template>
  <form ref="form" style="display: grid; gap: 16px" novalidate @submit="join">
    <Input v-model="email" label="Email" name="email" type="email" :error="errors.email" />
    <Select v-model="team" label="Team" :items="teams" :error="errors.team" />
    <Button type="submit">Join</Button>
    <span role="status">{{ joined ? 'Joined' : '' }}</span>
  </form>
</template>
