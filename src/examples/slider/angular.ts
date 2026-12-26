import { Component, signal } from '@angular/core';
import { MkSliderComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSliderComponent],
  template: `
    <mk-slider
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
