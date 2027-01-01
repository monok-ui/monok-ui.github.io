import { Component } from '@angular/core';
import {
  MkBadgeComponent,
  MkSlotDirective,
  MkTableComponent,
  type MkTableColumn,
  type SortState,
} from '@monok-ui/angular';

interface Invoice {
  id: string;
  client: string;
  amount: number;
  paid: boolean;
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkBadgeComponent, MkSlotDirective, MkTableComponent],
  template: `
    <mk-table
      caption="Invoices"
      [columns]="columns"
      [rows]="invoices"
      [rowKey]="rowKey"
      [defaultSort]="defaultSort"
    >
      <ng-template mkSlot="cell" let-row="row" let-column="column" let-value="value">
        @if (column.id === 'status') {
          <mk-badge [tone]="row.paid ? 'success' : 'warning'">{{ row.paid ? 'Paid' : 'Open' }}</mk-badge>
        } @else {
          {{ value }}
        }
      </ng-template>
    </mk-table>
  `,
})
export class ExampleComponent {
  readonly invoices: Invoice[] = [
    { id: 'INV-204', client: 'Northwind', amount: 1840, paid: true },
    { id: 'INV-205', client: 'Contoso', amount: 320, paid: false },
    { id: 'INV-206', client: 'Fabrikam', amount: 2475, paid: true },
  ];
  readonly defaultSort: SortState = { columnId: 'amount', direction: 'desc' };
  readonly columns: MkTableColumn<Invoice>[] = [
    { id: 'client', header: 'Client', accessor: (invoice) => invoice.client, sortable: true },
    { id: 'amount', header: 'Amount', accessor: (invoice) => invoice.amount, sortable: true, align: 'end' },
    { id: 'status', header: 'Status' },
  ];
  readonly rowKey = (invoice: Invoice) => invoice.id;
}
