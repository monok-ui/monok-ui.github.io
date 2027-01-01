import { Component, signal } from '@angular/core';
import { Slider } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Slider],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-solid-slider
        label="Highest price"
        showValue
        [min]="100"
        [max]="1000"
        [step]="50"
        [defaultValue]="saved()"
        [formatValue]="price"
        (valueCommit)="saved.set($event)"
      />
      <output>Searching up to {{ price(saved()) }}</output>
    </div>
  `,
})
export class ExampleComponent {
  readonly saved = signal(300);
  readonly price = (value: number) => `$${value}`;
}
