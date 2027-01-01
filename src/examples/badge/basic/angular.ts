import { Component } from '@angular/core';
import { Badge } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Badge],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 8px">
      <mk-solid-badge>Draft</mk-solid-badge>
      <mk-solid-badge tone="accent">New</mk-solid-badge>
      <mk-solid-badge tone="success">Paid</mk-solid-badge>
      <mk-solid-badge tone="warning">Due soon</mk-solid-badge>
      <mk-solid-badge tone="danger">Overdue</mk-solid-badge>
    </div>
  `,
})
export class ExampleComponent {}
