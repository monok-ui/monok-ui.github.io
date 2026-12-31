import { Component, signal } from '@angular/core';
import { MkWheelDatePickerComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkWheelDatePickerComponent],
  template: `
    <div style="display: grid; gap: 10px; max-width: 260px; width: 100%">
      <mk-wheel-date-picker
        aria-label="Reminder time"
        mode="time"
        [minuteStep]="5"
        [value]="value()"
        (valueChange)="value.set($event)"
      />
      <span style="font-size: 13px">Value: {{ value() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly value = signal('09:30');
}
