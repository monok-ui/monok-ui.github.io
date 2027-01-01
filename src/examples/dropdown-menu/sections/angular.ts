import { Component, signal } from '@angular/core';
import { Button, DropdownMenu, type MenuEntry, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, DropdownMenu, TriggerDirective],
  template: `
    <mk-solid-dropdown-menu align="end" [items]="items">
      <mk-solid-button mkSolidTrigger variant="surface">Sort: {{ sort() }}</mk-solid-button>
    </mk-solid-dropdown-menu>
  `,
})
export class ExampleComponent {
  readonly sort = signal('Newest');
  readonly items: MenuEntry[] = [
    { type: 'label', label: 'By date' },
    { id: 'new', label: 'Newest first', onSelect: () => this.sort.set('Newest') },
    { id: 'old', label: 'Oldest first', onSelect: () => this.sort.set('Oldest') },
    { type: 'label', label: 'By name' },
    { id: 'az', label: 'A to Z', onSelect: () => this.sort.set('A to Z') },
  ];
}
