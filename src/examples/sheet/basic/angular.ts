import { Component } from '@angular/core';
import { Button, Checkbox, Select, Sheet, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    Button,
    Checkbox,
    Select,
    Sheet,
    SlotDirective,
    TriggerDirective,
  ],
  template: `
    <mk-solid-sheet title="Filter tasks" side="end">
      <mk-solid-button mkSolidTrigger variant="surface">Filters</mk-solid-button>
      <ng-template mkSolidSlot="content">
        <div style="display: grid; gap: 20px; margin-block-start: 16px">
          <mk-solid-select label="Status" [items]="statuses" defaultValue="open" />
          <mk-solid-checkbox label="Only tasks assigned to me" />
        </div>
      </ng-template>
      <ng-template mkSolidSlot="footer" let-close="close">
        <mk-solid-button (click)="close()">Show tasks</mk-solid-button>
      </ng-template>
    </mk-solid-sheet>
  `,
})
export class ExampleComponent {
  readonly statuses = [
    { value: 'any', label: 'Any status' },
    { value: 'open', label: 'Open' },
    { value: 'done', label: 'Done' },
  ];
}
