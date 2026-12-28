import { Component } from '@angular/core';
import { MkActionSheetComponent, MkButtonComponent, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkActionSheetComponent, MkButtonComponent, MkTriggerDirective],
  template: `
    <mk-action-sheet
      title="Meeting notes"
      description="Choose what to do with this copy."
      [items]="items"
      (itemSelect)="run($event)"
    >
      <mk-button mkTrigger variant="surface">Share note</mk-button>
    </mk-action-sheet>
  `,
})
export class ExampleComponent {
  readonly items = [
    { id: 'copy-link', label: 'Copy link' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'delete', label: 'Delete note', destructive: true },
  ];

  run(id: string): void {
    console.log(id);
  }
}
