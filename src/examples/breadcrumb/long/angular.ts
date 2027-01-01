import { Component } from '@angular/core';
import { Breadcrumb } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Breadcrumb],
  template: `
    <mk-solid-breadcrumb aria-label="Folder" [maxItems]="3" [items]="items" />
  `,
})
export class ExampleComponent {
  readonly items = [
    { label: 'Files', href: '/' },
    { label: 'Clients', href: '/start/' },
    { label: 'Northwind', href: '/theming/' },
    { label: 'Contracts', href: '/advanced/' },
    { label: '2027' },
  ];
}
