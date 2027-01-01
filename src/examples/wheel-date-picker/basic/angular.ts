import { Component } from '@angular/core';
import { WheelDatePicker } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [WheelDatePicker],
  template: `<mk-solid-wheel-date-picker aria-label="Arrival date" mode="date" [(value)]="value" />`,
})
export class ExampleComponent {
  value = '2027-01-15';
}
