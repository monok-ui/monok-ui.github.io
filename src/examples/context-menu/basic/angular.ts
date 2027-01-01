import { Component, signal } from '@angular/core';
import { Card, ContextMenu, type MenuEntry } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Card, ContextMenu],
  template: `
    <mk-solid-context-menu [items]="items" (itemSelect)="last.set($event.label)">
      <mk-solid-card title="Budget 2027" description="Right-click this card" [headingLevel]="2">
        Last action: {{ last() }}
      </mk-solid-card>
    </mk-solid-context-menu>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly items: MenuEntry[] = [
    { id: 'open', label: 'Open' },
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', destructive: true },
  ];
}
