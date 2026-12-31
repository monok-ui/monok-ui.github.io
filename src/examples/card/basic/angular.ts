import { Component } from '@angular/core';
import { MkBadgeComponent, MkButtonComponent, MkCardComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkBadgeComponent, MkButtonComponent, MkCardComponent, MkSlotDirective],
  template: `
    <mk-card title="Team plan" description="Renews on 1 February" [headingLevel]="2">
      <ng-template mkSlot="actions"><mk-badge tone="success">Active</mk-badge></ng-template>
      Eight of ten seats are in use.
      <ng-template mkSlot="footer"><mk-button variant="surface">Change plan</mk-button></ng-template>
    </mk-card>
  `,
})
export class ExampleComponent {}
