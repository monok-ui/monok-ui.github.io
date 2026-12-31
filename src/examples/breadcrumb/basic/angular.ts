import { Component } from '@angular/core';
import { MkBreadcrumbComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkBreadcrumbComponent],
  template: `
    <mk-breadcrumb [items]="items" />
  `,
})
export class ExampleComponent {
  readonly items = [{ label: 'Home', href: '/' }, { label: 'Components', href: '/components/' }, { label: 'Breadcrumb' }];
}
