import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective, type MkMenuEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-dropdown-menu [items]="items" (select)="last.set($event.label)">
        <mk-button mkTrigger variant="surface">Project actions</mk-button>
      </mk-dropdown-menu>
      <span>Last action: {{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly items: MkMenuEntry[] = [
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'transfer', label: 'Transfer ownership', disabled: true },
    { type: 'separator' },
    { id: 'delete', label: 'Delete project', destructive: true },
  ];
}
