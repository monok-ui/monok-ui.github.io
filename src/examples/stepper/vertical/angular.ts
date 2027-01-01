import { Component } from '@angular/core';
import { Stepper } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Stepper],
  template: `
    <mk-solid-stepper aria-label="Delivery" orientation="vertical" [current]="1" [steps]="steps" />
  `,
})
export class ExampleComponent {
  readonly steps = [
    { id: 'packed', label: 'Packed', description: 'Monday, 9:40' },
    { id: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
    { id: 'delivered', label: 'Delivered', description: 'We send you a message' },
  ];
}
