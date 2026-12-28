<script setup lang="ts">
import { MkTable } from '@monok-ui/vue';

interface Invoice {
  id: string;
  client: string;
  amount: number;
}
const invoices: Invoice[] = [
  { id: 'INV-204', client: 'Northwind', amount: 1840 },
  { id: 'INV-205', client: 'Contoso', amount: 320 },
];
const columns = [
  { id: 'client', header: 'Client', accessor: (invoice: Invoice) => invoice.client, sortable: true },
  { id: 'amount', header: 'Amount', accessor: (invoice: Invoice) => invoice.amount, sortable: true },
];
</script>

<template>
  <MkTable caption="Invoices" :columns="columns" :rows="invoices" :row-key="(invoice: Invoice) => invoice.id" />
</template>
