import { Component, signal } from '@angular/core';
import { MkActionSheetComponent, MkButtonComponent, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkActionSheetComponent, MkButtonComponent, MkTriggerDirective],
  template: `
    <div style="display: grid; gap: 12px; justify-items: start">
      <mk-action-sheet
        title="Meeting notes"
        description="Choose what to do with this copy."
        [items]="items"
        (itemSelect)="choice.set($event)"
      >
        <mk-button mkTrigger variant="surface">Share note</mk-button>
      </mk-action-sheet>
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
