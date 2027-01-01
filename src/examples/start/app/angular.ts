// Add @monok-ui/sculpted-solid/styles.css to "styles" in angular.json.
import { Component, signal } from '@angular/core';
import { Button, Select } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Select],
  template: `
    <div style="display: grid; gap: 16px; width: 240px">
      <mk-solid-select label="Coffee" [items]="sizes" [value]="size()" (valueChange)="size.set($event)" />
      <mk-solid-button (click)="orders.set(orders() + 1)">Order {{ size() }}</mk-solid-button>
      <span role="status">Orders: {{ orders() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly size = signal('small');
  readonly orders = signal(0);
  readonly sizes = [
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
  ];
}
