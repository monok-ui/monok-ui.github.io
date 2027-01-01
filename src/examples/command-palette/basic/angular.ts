import { Component, signal } from '@angular/core';
import { Button, type CommandItem, CommandPalette, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, CommandPalette, TriggerDirective],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-solid-command-palette [items]="commands" hotkey="Mod+K" (select)="last.set($event.label)">
        <mk-solid-button mkSolidTrigger variant="surface">Find a command</mk-solid-button>
      </mk-solid-command-palette>
      <span>Last command: {{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('nothing yet');
  readonly commands: CommandItem[] = [
    { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
    { id: 'new-project', label: 'New project', group: 'Create' },
    { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
    { id: 'calendar', label: 'Go to calendar', group: 'Go to' },
    { id: 'theme', label: 'Change theme', group: 'Settings', keywords: ['dark', 'light'] },
  ];
}
