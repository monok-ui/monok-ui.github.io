import { Component, signal } from '@angular/core';
import { Table, type TableColumn } from '@monok-ui/sculpted-solid/angular';

interface FileRow {
  name: string;
  size: number;
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Table],
  template: `
    <mk-solid-table
      [caption]="'Files, ' + selected().length + ' selected'"
      [rows]="files"
      [rowKey]="rowKey"
      [selectedKeys]="selected()"
      (selectedKeysChange)="selected.set($event)"
      [columns]="columns"
    />
  `,
})
export class ExampleComponent {
  readonly selected = signal(['Logo.svg']);
  readonly files: FileRow[] = [
    { name: 'Budget.xlsx', size: 84 },
    { name: 'Contract.pdf', size: 312 },
    { name: 'Logo.svg', size: 6 },
  ];
  readonly columns: TableColumn<FileRow>[] = [
    { id: 'name', header: 'Name', accessor: (file) => file.name },
    { id: 'size', header: 'Size in KB', accessor: (file) => file.size, align: 'end' },
  ];
  readonly rowKey = (file: FileRow) => file.name;
}
