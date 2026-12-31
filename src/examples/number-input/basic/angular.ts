import { Component, signal } from '@angular/core';
import { MkNumberInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkNumberInputComponent],
  template: `
    <mk-number-input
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
