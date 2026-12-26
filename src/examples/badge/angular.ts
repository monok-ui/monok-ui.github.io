import { Component } from '@angular/core';
import { MkBadgeComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkBadgeComponent],
  template: `
    <mk-badge tone="success">Paid</mk-badge>
  `,
})
export class ExampleComponent {}
