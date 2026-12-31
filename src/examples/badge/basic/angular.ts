import { Component } from '@angular/core';
import { MkBadgeComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkBadgeComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      <mk-badge>Draft</mk-badge>
      <mk-badge tone="accent">New</mk-badge>
      <mk-badge tone="success">Paid</mk-badge>
      <mk-badge tone="warning">Due soon</mk-badge>
      <mk-badge tone="danger">Overdue</mk-badge>
    </div>
  `,
})
export class ExampleComponent {}
