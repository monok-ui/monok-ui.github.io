import { Component } from '@angular/core';
import { MkButtonComponent, MkPopoverComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkPopoverComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <mk-popover>
      <mk-button mkTrigger variant="surface">Details</mk-button>
      <ng-template mkSlot="content" let-close="close">
        <p>Created on 26 December by Dana.</p>
        <mk-button size="sm" (click)="close()">Got it</mk-button>
      </ng-template>
    </mk-popover>
  `,
})
export class ExampleComponent {}
