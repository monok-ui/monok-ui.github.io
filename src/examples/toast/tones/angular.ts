import { Component } from '@angular/core';
import { MkButtonComponent, toast } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-button variant="surface" (click)="toast.success('Payment received')">Success</mk-button>
      <mk-button
        variant="surface"
        (click)="toast.error('Payment failed', { description: 'The card was declined.' })"
      >
        Error
      </mk-button>
      <mk-button variant="surface" (click)="toast.info('A new version is ready')">Info</mk-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly toast = toast;
}
