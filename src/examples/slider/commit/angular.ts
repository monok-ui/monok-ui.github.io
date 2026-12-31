import { Component, signal } from '@angular/core';
import { MkSliderComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSliderComponent],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-slider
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
