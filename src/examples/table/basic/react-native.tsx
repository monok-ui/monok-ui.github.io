import { Badge, Table } from '@monok-ui/sculpted-solid/react-native';

const invoices = [
  { id: 'INV-204', client: 'Northwind', amount: 1840, paid: true },
  { id: 'INV-205', client: 'Contoso', amount: 320, paid: false },
  { id: 'INV-206', client: 'Fabrikam', amount: 2475, paid: true },
];

export default function Example() {
  return (
    <Table
      caption="Invoices"
      rows={invoices}
      rowKey={(invoice) => invoice.id}
      defaultSort={{ columnId: 'amount', direction: 'desc' }}
      columns={[
        { id: 'client', header: 'Client', accessor: (invoice) => invoice.client, sortable: true },
        { id: 'amount', header: 'Amount', accessor: (invoice) => invoice.amount, sortable: true, align: 'end', width: 96 },
        {
          id: 'status',
          header: 'Status',
          width: 96,
          cell: (invoice) => (
            <Badge tone={invoice.paid ? 'success' : 'warning'}>{invoice.paid ? 'Paid' : 'Open'}</Badge>
          ),
        },
      ]}
    />
  );
}
