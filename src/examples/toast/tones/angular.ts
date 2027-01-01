import { Component } from '@angular/core';
import { Button, toast } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-solid-button variant="surface" (click)="toast.success('Payment received')">Success</mk-solid-button>
      <mk-solid-button
        variant="surface"
        (click)="toast.error('Payment failed', { description: 'The card was declined.' })"
      >
        Error
      </mk-solid-button>
      <mk-solid-button variant="surface" (click)="toast.info('A new version is ready')">Info</mk-solid-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly toast = toast;
}
