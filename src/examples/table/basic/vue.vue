<script setup lang="ts">
import { Badge, type SortState, Table, type VueTableColumn } from '@monok-ui/sculpted-solid/vue';

interface Invoice {
  id: string;
  client: string;
  amount: number;
  paid: boolean;
}

const invoices: Invoice[] = [
  { id: 'INV-204', client: 'Northwind', amount: 1840, paid: true },
  { id: 'INV-205', client: 'Contoso', amount: 320, paid: false },
  { id: 'INV-206', client: 'Fabrikam', amount: 2475, paid: true },
];
const defaultSort: SortState = { columnId: 'amount', direction: 'desc' };
const columns: VueTableColumn<Invoice>[] = [
  { id: 'client', header: 'Client', accessor: (invoice) => invoice.client, sortable: true },
  { id: 'amount', header: 'Amount', accessor: (invoice) => invoice.amount, sortable: true, align: 'end' },
  { id: 'status', header: 'Status' },
];
</script>

<template>
  <Table
    caption="Invoices"
    :columns="columns"
    :rows="invoices"
    :row-key="(invoice: Invoice) => invoice.id"
    :default-sort="defaultSort"
  >
    <template #cell="{ row, column, value }">
      <Badge v-if="column.id === 'status'" :tone="row.paid ? 'success' : 'warning'">
        {{ row.paid ? 'Paid' : 'Open' }}
      </Badge>
      <template v-else>{{ value }}</template>
    </template>
  </Table>
</template>
