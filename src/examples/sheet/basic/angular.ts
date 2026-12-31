import { Component } from '@angular/core';
import { MkButtonComponent, MkCheckboxComponent, MkSheetComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkCheckboxComponent, MkSheetComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <mk-sheet title="Filter tasks" side="end">
      <mk-button mkTrigger variant="surface">Filters</mk-button>
      <ng-template mkSlot="content"><mk-checkbox label="Only tasks assigned to me" /></ng-template>
      <ng-template mkSlot="footer" let-close="close">
        <mk-button (click)="close()">Show tasks</mk-button>
      </ng-template>
    </mk-sheet>
  `,
})
export class ExampleComponent {}
