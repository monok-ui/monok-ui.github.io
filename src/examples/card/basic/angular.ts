import { Component } from '@angular/core';
import { Badge, Button, Card, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Badge, Button, Card, SlotDirective],
  template: `
    <mk-solid-card title="Team plan" description="Renews on 1 February" [headingLevel]="2">
      <ng-template mkSolidSlot="actions"><mk-solid-badge tone="success">Active</mk-solid-badge></ng-template>
      Eight of ten seats are in use.
      <ng-template mkSolidSlot="footer"><mk-solid-button variant="surface">Change plan</mk-solid-button></ng-template>
    </mk-solid-card>
  `,
})
export class ExampleComponent {}
