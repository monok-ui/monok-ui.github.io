import { Component } from '@angular/core';
import { DatePicker } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [DatePicker],
  template: `
    <mk-solid-date-picker
      label="Delivery"
      placeholder="Choose a weekday"
      min="2027-01-04"
      max="2027-02-26"
      [isDateDisabled]="isWeekend"
    />
  `,
})
export class ExampleComponent {
  readonly isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00Z`).getUTCDay());
}
