import { Component } from '@angular/core';
import {
  MkButtonComponent,
  MkCheckboxComponent,
  MkSelectComponent,
  MkSheetComponent,
  MkSlotDirective,
  MkTriggerDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    MkButtonComponent,
    MkCheckboxComponent,
    MkSelectComponent,
    MkSheetComponent,
    MkSlotDirective,
    MkTriggerDirective,
  ],
  template: `
    <mk-sheet title="Filter tasks" side="end">
      <mk-button mkTrigger variant="surface">Filters</mk-button>
      <ng-template mkSlot="content">
        <div style="display: grid; gap: 20px; margin-block-start: 16px">
          <mk-select label="Status" [items]="statuses" defaultValue="open" />
          <mk-checkbox label="Only tasks assigned to me" />
        </div>
      </ng-template>
      <ng-template mkSlot="footer" let-close="close">
        <mk-button (click)="close()">Show tasks</mk-button>
      </ng-template>
    </mk-sheet>
  `,
})
export class ExampleComponent {
  readonly statuses = [
    { value: 'any', label: 'Any status' },
    { value: 'open', label: 'Open' },
    { value: 'done', label: 'Done' },
  ];
}
