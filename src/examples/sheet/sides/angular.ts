import { Component } from '@angular/core';
import { MkButtonComponent, MkSheetComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSheetComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      @for (side of sides; track side) {
        <mk-sheet [side]="side" title="Share this board" description="Anyone with the link can view it.">
          <mk-button mkTrigger variant="surface">{{ side }}</mk-button>
          <ng-template mkSlot="footer" let-close="close">
            <mk-button (click)="close()">Copy link</mk-button>
          </ng-template>
        </mk-sheet>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly sides = ['start', 'end', 'top', 'bottom'] as const;
}
