<template>
  <mk-table
    caption="Invoices"
    :columns="columns"
    :rows="invoices"
    :row-key="(invoice: Invoice) => invoice.id"
    :default-sort="{ columnId: 'amount', direction: 'desc' }"
  >
    <template #cell="{ row, column, value }">
      <mk-badge v-if="column.id === 'status'" :tone="row.paid ? 'success' : 'warning'">
        {{ row.paid ? 'Paid' : 'Open' }}
      </mk-badge>
      <text v-else>{{ value }}</text>
    </template>
  </mk-table>
</template>

<script setup lang="ts">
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
const columns = [
  { id: 'client', header: 'Client', accessor: (invoice: Invoice) => invoice.client, sortable: true },
  { id: 'amount', header: 'Amount', accessor: (invoice: Invoice) => invoice.amount, sortable: true, align: 'end' },
  { id: 'status', header: 'Status' },
];
</script>
