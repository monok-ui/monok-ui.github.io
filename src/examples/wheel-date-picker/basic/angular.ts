import { Component } from '@angular/core';
import { MkWheelDatePickerComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkWheelDatePickerComponent],
  template: `<mk-wheel-date-picker aria-label="Arrival date" mode="date" [(value)]="value" />`,
})
export class ExampleComponent {
  value = '2027-01-15';
}
