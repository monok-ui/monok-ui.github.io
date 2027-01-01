import { Component } from '@angular/core';
import { type WheelColumn, WheelPicker, type WheelValue } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [WheelPicker],
  template: `<mk-solid-wheel-picker aria-label="Duration" [columns]="columns" [(value)]="value" />`,
})
export class ExampleComponent {
  readonly columns: WheelColumn[] = [
    {
      id: 'hours',
      label: 'Hours',
      suffix: 'h',
      items: Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: String(i) })),
    },
    {
      id: 'minutes',
      label: 'Minutes',
      suffix: 'm',
      items: ['0', '15', '30', '45'].map((v) => ({ value: v, label: v.padStart(2, '0') })),
    },
  ];
  value: WheelValue = { hours: '1', minutes: '30' };
}
