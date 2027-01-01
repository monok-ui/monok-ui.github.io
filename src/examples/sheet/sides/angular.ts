import { Component } from '@angular/core';
import { Button, Sheet, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Sheet, SlotDirective, TriggerDirective],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      @for (side of sides; track side) {
        <mk-solid-sheet [side]="side" title="Share this board" description="Anyone with the link can view it.">
          <mk-solid-button mkSolidTrigger variant="surface">{{ side }}</mk-solid-button>
          <ng-template mkSolidSlot="footer" let-close="close">
            <mk-solid-button (click)="close()">Copy link</mk-solid-button>
          </ng-template>
        </mk-solid-sheet>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly sides = ['start', 'end', 'top', 'bottom'] as const;
}
