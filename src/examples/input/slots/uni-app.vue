<template>
  <view style="display: grid; gap: 16px">
    <mk-input v-model="amount" label="Amount" type="digit" />
    <mk-input v-model="filter" label="Filter" clearable />
    <mk-input label="Workspace" default-value="acme" disabled />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const amount = ref('48.00');
const filter = ref('invoices');
</script>
