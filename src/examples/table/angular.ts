import { Component } from '@angular/core';
import { MkTableComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTableComponent],
  template: `
    <mk-table caption="Invoices" [columns]="columns" [rows]="invoices" [rowKey]="rowKey" />
  `,
})
export class ExampleComponent {
  readonly invoices = [
    { id: 'INV-204', client: 'Northwind', amount: 1840 },
    { id: 'INV-205', client: 'Contoso', amount: 320 },
  ];
  readonly columns = [
    { id: 'client', header: 'Client', accessor: (invoice: { client: string }) => invoice.client, sortable: true },
    { id: 'amount', header: 'Amount', accessor: (invoice: { amount: number }) => invoice.amount, sortable: true },
  ];
  readonly rowKey = (invoice: { id: string }) => invoice.id;
}
