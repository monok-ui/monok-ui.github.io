import { Component } from '@angular/core';
import { NumberInput } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [NumberInput],
  template: `
    <mk-solid-number-input
      label="Price in euros"
      name="price"
      [min]="0"
      [step]="0.1"
      decimalSeparator=","
      [defaultValue]="2.5"
    />
  `,
})
export class ExampleComponent {}
