import { Component, signal } from '@angular/core';
import { MkDatePickerComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkDatePickerComponent],
  template: `
    <mk-date-picker
      label="Arrival"
      [value]="day()"
      (valueChange)="day.set($event)"
      description="Check-in starts at three."
    />
  `,
})
export class ExampleComponent {
  readonly day = signal<string | null>('2027-01-15');
}
