import { Component } from '@angular/core';
import { Breadcrumb } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Breadcrumb],
  template: `
    <mk-solid-breadcrumb [items]="items" />
  `,
})
export class ExampleComponent {
  readonly items = [{ label: 'Home', href: '/' }, { label: 'Market', href: '/market/' }, { label: 'Breadcrumb' }];
}
