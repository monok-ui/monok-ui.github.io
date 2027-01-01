import { Component, signal } from '@angular/core';
import { Slider } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Slider],
  template: `
    <mk-solid-slider
      label="Volume"
      showValue
      [step]="5"
      [formatValue]="percent"
      [value]="volume()"
      (valueChange)="volume.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly volume = signal(40);
  readonly percent = (value: number) => `${value}%`;
}
