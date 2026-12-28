import { Component } from '@angular/core';
import { MkCardComponent, MkContextMenuComponent, type MkMenuEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkCardComponent, MkContextMenuComponent],
  template: `
    <mk-context-menu [items]="items" (itemSelect)="run($event.id)">
      <mk-card title="Budget 2027">Right-click this card.</mk-card>
    </mk-context-menu>
  `,
})
export class ExampleComponent {
  readonly items: MkMenuEntry[] = [
    { id: 'open', label: 'Open' },
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', destructive: true },
  ];

  run(id: string) {
    console.log(id);
  }
}
