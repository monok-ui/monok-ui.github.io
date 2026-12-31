import { Component } from '@angular/core';
import { MkStepperComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkStepperComponent],
  template: `
    <mk-stepper aria-label="Delivery" orientation="vertical" [current]="1" [steps]="steps" />
  `,
})
export class ExampleComponent {
  readonly steps = [
    { id: 'packed', label: 'Packed', description: 'Monday, 9:40' },
    { id: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
    { id: 'delivered', label: 'Delivered', description: 'We send you a message' },
  ];
}
