import { Component } from '@angular/core';
import { MkReorderListComponent, type MkReorderListItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkReorderListComponent],
  template: `<mk-reorder-list aria-label="Morning routine" [items]="items" (reorder)="order = $event" />`,
})
export class ExampleComponent {
  readonly items: MkReorderListItem[] = [
    { id: 'coffee', label: 'Make coffee', description: '07:30' },
    { id: 'inbox', label: 'Read inbox', description: '08:00' },
    { id: 'standup', label: 'Team standup', description: '09:30' },
  ];
  order = this.items.map((item) => item.id);
}
