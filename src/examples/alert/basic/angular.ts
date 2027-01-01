import { Component } from '@angular/core';
import { Alert, Button, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Alert, Button, SlotDirective],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-solid-alert title="Payment failed" tone="danger">
        The bank declined the card that ends in 4242.
        <ng-template mkSolidSlot="action"><mk-solid-button variant="surface" size="sm">Update card</mk-solid-button></ng-template>
      </mk-solid-alert>
      <mk-solid-alert title="Your trial ends on Friday" tone="warning" />
      <mk-solid-alert title="Backups run every night at two" />
    </div>
  `,
})
export class ExampleComponent {}
