import { Component } from '@angular/core';
import { Button, Popover, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Popover, SlotDirective, TriggerDirective],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      @for (side of sides; track side) {
        <mk-solid-popover [side]="side" align="center">
          <mk-solid-button mkSolidTrigger variant="surface">{{ side }}</mk-solid-button>
          <ng-template mkSolidSlot="content">
            Opens on the {{ side }}, or the opposite side when there is no room.
          </ng-template>
        </mk-solid-popover>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly sides = ['top', 'right', 'bottom', 'left'] as const;
}
