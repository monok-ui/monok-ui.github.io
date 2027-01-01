import { Component, signal } from '@angular/core';
import { NumberInput } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [NumberInput],
  template: `
    <mk-solid-number-input
      label="Guests"
      [min]="1"
      [max]="12"
      [value]="guests()"
      (valueChange)="guests.set($event)"
      description="Up to twelve at one table."
    />
  `,
})
export class ExampleComponent {
  readonly guests = signal<number | null>(2);
}
