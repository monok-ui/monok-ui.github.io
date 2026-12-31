// Add @monok-ui/angular/styles.css to "styles" in angular.json.
import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkSelectComponent, MonokProviderDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSelectComponent, MonokProviderDirective],
  template: `
    <div monokProvider style="background: white; color: black; padding: 24px; border-radius: 16px">
      <div style="display: grid; gap: 16px; width: 240px">
        <mk-select label="Coffee" [items]="sizes" [value]="size()" (valueChange)="size.set($event)" />
        <mk-button (click)="orders.set(orders() + 1)">Order {{ size() }}</mk-button>
        <span role="status">Orders: {{ orders() }}</span>
      </div>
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
