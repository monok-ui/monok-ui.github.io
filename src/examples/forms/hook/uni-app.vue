<template>
  <view style="display: grid; gap: 16px">
    <mk-input v-model="values.email" label="Email" :error="submitted ? result.errors.email : ''" />
    <view>
      <mk-select
        v-model="values.team"
        label="Team"
        :items="teams"
        :error="submitted ? result.errors.team : ''"
      />
    </view>
    <mk-button @press="submit">Join</mk-button>
    <text role="status">{{ joined ? 'Joined' : '' }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { validateForm } from '@monok-ui/mp/form-validation';

const teams = [
  { value: 'design', label: 'Design' },
  { value: 'sales', label: 'Sales' },
];
const rules = {
  email: { required: 'Enter an email address' },
  team: { required: 'Choose a team' },
};
const values = reactive({ email: '', team: '' });
const submitted = ref(false);
const joined = ref(false);
const result = computed(() => validateForm(values, rules));
const submit = () => {
  submitted.value = true;
  joined.value = result.value.valid;
};
</script>
