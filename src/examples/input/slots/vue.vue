<script setup lang="ts">
import { MkInput } from '@monok-ui/vue';
</script>

<template>
  <div style="display: grid; gap: 16px">
    <MkInput label="Amount" inputmode="decimal" default-value="48.00">
      <template #start>$</template>
      <template #end>USD</template>
    </MkInput>
    <MkInput label="Filter" default-value="invoices" clearable />
    <MkInput label="Workspace" default-value="acme" disabled />
  </div>
</template>
