import { Component } from '@angular/core';
import { Badge, SlotDirective, type SortState, Table, type TableColumn } from '@monok-ui/sculpted-solid/angular';

interface Invoice {
  id: string;
  client: string;
  amount: number;
  paid: boolean;
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Badge, SlotDirective, Table],
  template: `
    <mk-solid-table
      caption="Invoices"
      [columns]="columns"
      [rows]="invoices"
      [rowKey]="rowKey"
      [defaultSort]="defaultSort"
    >
      <ng-template mkSolidSlot="cell" let-row="row" let-column="column" let-value="value">
        @if (column.id === 'status') {
          <mk-solid-badge [tone]="row.paid ? 'success' : 'warning'">{{ row.paid ? 'Paid' : 'Open' }}</mk-solid-badge>
        } @else {
          {{ value }}
        }
      </ng-template>
    </mk-solid-table>
  `,
})
export class ExampleComponent {
  readonly invoices: Invoice[] = [
    { id: 'INV-204', client: 'Northwind', amount: 1840, paid: true },
    { id: 'INV-205', client: 'Contoso', amount: 320, paid: false },
    { id: 'INV-206', client: 'Fabrikam', amount: 2475, paid: true },
  ];
  readonly defaultSort: SortState = { columnId: 'amount', direction: 'desc' };
  readonly columns: TableColumn<Invoice>[] = [
    { id: 'client', header: 'Client', accessor: (invoice) => invoice.client, sortable: true },
    { id: 'amount', header: 'Amount', accessor: (invoice) => invoice.amount, sortable: true, align: 'end' },
    { id: 'status', header: 'Status' },
  ];
  readonly rowKey = (invoice: Invoice) => invoice.id;
}
