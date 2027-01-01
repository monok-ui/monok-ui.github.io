import { Component, signal } from '@angular/core';
import { ActionSheet, Button, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ActionSheet, Button, TriggerDirective],
  template: `
    <div style="display: grid; gap: 12px; justify-items: start">
      <mk-solid-action-sheet
        title="Meeting notes"
        description="Choose what to do with this copy."
        [items]="items"
        (itemSelect)="choice.set($event)"
      >
        <mk-solid-button mkSolidTrigger variant="surface">Share note</mk-solid-button>
      </mk-solid-action-sheet>
      <span style="font-size: 13px">Last choice: {{ choice() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly choice = signal('None yet');
  readonly items = [
    { id: 'copy-link', label: 'Copy link' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'delete', label: 'Delete note', destructive: true },
  ];
}
