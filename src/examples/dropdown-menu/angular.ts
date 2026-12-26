import { Component } from '@angular/core';
import { MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective, type MkMenuEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective],
  template: `
    <mk-dropdown-menu [items]="items" (select)="run($event.id)">
      <mk-button mkTrigger variant="surface">Project actions</mk-button>
    </mk-dropdown-menu>
  `,
})
export class ExampleComponent {
  readonly items: MkMenuEntry[] = [
    { id: 'rename', label: 'Rename' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete project', destructive: true },
  ];

  run(id: string): void {
    console.log(id);
  }
}
