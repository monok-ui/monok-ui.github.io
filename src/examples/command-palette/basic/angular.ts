import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkCommandPaletteComponent, MkTriggerDirective, type MkCommandItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkCommandPaletteComponent, MkTriggerDirective],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-command-palette [items]="commands" hotkey="Mod+K" (select)="last.set($event.label)">
        <mk-button mkTrigger variant="surface">Find a command</mk-button>
      </mk-command-palette>
      <span>Last command: {{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly commands: MkCommandItem[] = [
    { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
    { id: 'new-project', label: 'New project', group: 'Create' },
    { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
    { id: 'calendar', label: 'Go to calendar', group: 'Go to' },
    { id: 'theme', label: 'Change theme', group: 'Settings', keywords: ['dark', 'light'] },
  ];
}
