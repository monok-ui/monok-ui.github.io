import { Component } from '@angular/core';
import { MkTabsComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTabsComponent],
  template: `
    <mk-tabs label="Invoice" [items]="items" />
  `,
})
export class ExampleComponent {
  readonly items = [
    { value: 'summary', label: 'Summary', content: 'Invoice 1042, due 14 January.' },
    { value: 'items', label: 'Items', content: 'Two workshops at $240.00 each.' },
  ];
}
