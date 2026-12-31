import { Component, signal } from '@angular/core';
import { MkCardComponent, MkContextMenuComponent, type MkMenuEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkCardComponent, MkContextMenuComponent],
  template: `
    <mk-context-menu [items]="items" (itemSelect)="last.set($event.label)">
      <mk-card title="Budget 2027" description="Right-click this card" [headingLevel]="2">
        Last action: {{ last() }}
      </mk-card>
    </mk-context-menu>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly items: MkMenuEntry[] = [
    { id: 'open', label: 'Open' },
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', destructive: true },
  ];
}
