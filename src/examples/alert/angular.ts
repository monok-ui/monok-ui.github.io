import { Component } from '@angular/core';
import { MkAlertComponent, MkButtonComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAlertComponent, MkButtonComponent, MkSlotDirective],
  template: `
    <mk-alert title="Payment failed" tone="danger">
      The bank declined the card that ends in 4242.
      <ng-template mkSlot="action"><mk-button variant="surface" size="sm">Update card</mk-button></ng-template>
    </mk-alert>
  `,
})
export class ExampleComponent {}
