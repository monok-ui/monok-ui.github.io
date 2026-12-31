import { Component } from '@angular/core';
import { MkNumberInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkNumberInputComponent],
  template: `
    <mk-number-input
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
