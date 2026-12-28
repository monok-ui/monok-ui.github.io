import { Component } from '@angular/core';
import { MkButtonComponent, MkCommandPaletteComponent, MkTriggerDirective, type MkCommandItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkCommandPaletteComponent, MkTriggerDirective],
  template: `
    <mk-command-palette [items]="commands" hotkey="Mod+K" (select)="run($event.id)">
      <mk-button mkTrigger variant="surface">Find a command</mk-button>
    </mk-command-palette>
  `,
})
export class ExampleComponent {
  readonly commands: MkCommandItem[] = [
    { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
    { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
  ];

  run(id: string) {
    console.log(id);
  }
}
