import { Component, signal } from '@angular/core';
import { Button, DropdownMenu, type MenuEntry, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, DropdownMenu, TriggerDirective],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-solid-dropdown-menu [items]="items" (select)="last.set($event.label)">
        <mk-solid-button mkSolidTrigger variant="surface">Project actions</mk-solid-button>
      </mk-solid-dropdown-menu>
      <span>Last action: {{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly items: MenuEntry[] = [
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { id: 'duplicate', label: 'Duplicate' },
    { id: 'transfer', label: 'Transfer ownership', disabled: true },
    { type: 'separator' },
    { id: 'delete', label: 'Delete project', destructive: true },
  ];
}
