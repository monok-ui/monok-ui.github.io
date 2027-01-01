import { Component, signal } from '@angular/core';
import { ReorderList, type ReorderListItem } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ReorderList],
  template: `
    <div style="display: grid; gap: 12px; width: 100%">
      <mk-solid-reorder-list aria-label="Morning routine" [items]="items" (reorder)="order.set($event)" />
      <p style="margin: 0">Order: {{ order().join(' → ') }}</p>
    </div>
  `,
})
export class ExampleComponent {
  readonly items: ReorderListItem[] = [
    { id: 'coffee', label: 'Make coffee', description: '07:30' },
    { id: 'inbox', label: 'Read inbox', description: '08:00' },
    { id: 'standup', label: 'Team standup', description: '09:30' },
  ];
  readonly order = signal(this.items.map((item) => item.id));
}
