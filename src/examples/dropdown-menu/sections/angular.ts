import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective, type MkMenuEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkDropdownMenuComponent, MkTriggerDirective],
  template: `
    <mk-dropdown-menu align="end" [items]="items">
      <mk-button mkTrigger variant="surface">Sort: {{ sort() }}</mk-button>
    </mk-dropdown-menu>
  `,
})
export class ExampleComponent {
  readonly sort = signal('Newest');
  readonly items: MkMenuEntry[] = [
    { type: 'label', label: 'By date' },
    { id: 'new', label: 'Newest first', onSelect: () => this.sort.set('Newest') },
    { id: 'old', label: 'Oldest first', onSelect: () => this.sort.set('Oldest') },
    { type: 'label', label: 'By name' },
    { id: 'az', label: 'A to Z', onSelect: () => this.sort.set('A to Z') },
  ];
}
