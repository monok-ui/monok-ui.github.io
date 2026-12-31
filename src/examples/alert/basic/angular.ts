import { Component } from '@angular/core';
import { MkAlertComponent, MkButtonComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAlertComponent, MkButtonComponent, MkSlotDirective],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-alert title="Payment failed" tone="danger">
        The bank declined the card that ends in 4242.
        <ng-template mkSlot="action"><mk-button variant="surface" size="sm">Update card</mk-button></ng-template>
      </mk-alert>
      <mk-alert title="Your trial ends on Friday" tone="warning" />
      <mk-alert title="Backups run every night at two" />
    </div>
  `,
})
export class ExampleComponent {}
