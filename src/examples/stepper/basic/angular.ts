import { Component, signal } from '@angular/core';
import { MkStepperComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkStepperComponent],
  template: `
    <mk-stepper [steps]="steps" [current]="current()" (stepClick)="current.set($event.index)" />
  `,
})
export class ExampleComponent {
  readonly current = signal(1);
  readonly steps = [
    { id: 'cart', label: 'Cart' },
    { id: 'address', label: 'Address' },
    { id: 'payment', label: 'Payment' },
  ];
}
