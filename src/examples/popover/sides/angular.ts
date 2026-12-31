import { Component } from '@angular/core';
import { MkButtonComponent, MkPopoverComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkPopoverComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      @for (side of sides; track side) {
        <mk-popover [side]="side" align="center">
          <mk-button mkTrigger variant="surface">{{ side }}</mk-button>
          <ng-template mkSlot="content">
            Opens on the {{ side }}, or the opposite side when there is no room.
          </ng-template>
        </mk-popover>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly sides = ['top', 'right', 'bottom', 'left'] as const;
}
