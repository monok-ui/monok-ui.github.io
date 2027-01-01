<script setup lang="ts">
import { Input } from '@monok-ui/sculpted-solid/vue';
</script>

<template>
  <div style="display: grid; gap: 16px">
    <Input label="Amount" inputmode="decimal" default-value="48.00">
      <template #start>$</template>
      <template #end>USD</template>
    </Input>
    <Input label="Filter" default-value="invoices" clearable />
    <Input label="Workspace" default-value="acme" disabled />
  </div>
</template>
